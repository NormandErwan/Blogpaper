// Captures the images in images/ from the example site:
// - screenshot.jpg and tn.jpg: the Hugo themes gallery images, 3:2, at least 1500 × 1000 and 900 × 600
//   (https://github.com/gohugoio/hugoThemesSiteBuilder#media).
// - post-page.jpg: the README's post page.
// - after-install-*.png: the README's "after install" pages, from a copy of the example site without
//   its banner images.
//
// Needs Hugo and Dart Sass on the PATH, and the theme's fonts installed (Georgia, and one of the
// system-font fonts such as Segoe UI or Roboto): the captures show whichever fonts the machine has.
// From the repository root, execute:
//   npm ci --prefix scripts/screenshots
//   npm exec --prefix scripts/screenshots -- playwright install chromium
//   node scripts/screenshots/capture.mjs

import { execFileSync } from "node:child_process";
import { cp, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const exampleSite = join(root, "exampleSite");
const images = join(root, "images");
const viewport = { width: 1500, height: 1000 };

// The smallest encoding with sharp text, measured on each capture: JPEG for pages with photos (half the
// size of a palette PNG), palette PNG for pages of text. 4:4:4 JPEG keeps coloured fringes off the text.
const encoders = {
  ".jpg": (image) => image.jpeg({ quality: 80, mozjpeg: true, chromaSubsampling: "4:4:4" }),
  ".png": (image) => image.png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }),
};

const captures = [
  { site: "demo", path: "/", outputs: [{ file: "screenshot.jpg" }, { file: "tn.jpg", width: 900 }] },
  { site: "demo", path: "/posts/style-guide/", outputs: [{ file: "post-page.jpg" }] },
  { site: "bare", path: "/", outputs: [{ file: "after-install-homepage.png" }] },
  { site: "bare", path: "/posts/markdown-syntax/", outputs: [{ file: "after-install-post-page.png" }] },
];

const mimeTypes = {
  ".avif": "image/avif",
  ".css": "text/css",
  ".html": "text/html",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".xml": "application/xml",
};

// Serves a built site on a free local port.
async function serve(dir) {
  const server = createServer(async (request, response) => {
    let file = join(dir, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
    try {
      if ((await stat(file)).isDirectory()) file = join(file, "index.html");
      response.writeHead(200, { "Content-Type": mimeTypes[extname(file)] ?? "application/octet-stream" });
      response.end(await readFile(file));
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return server;
}

function build(source, destination, port) {
  execFileSync(
    "hugo",
    [
      "--panicOnWarning",
      "--source", source,
      "--themesDir", dirname(root),
      "--destination", destination,
      "--baseURL", `http://127.0.0.1:${port}/`,
    ],
    { stdio: "inherit" },
  );
}

// Deletes the banner images a fresh site would not have: banner.* and the images named after a page.
async function removeBanners(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const pages = new Set(entries.filter((e) => e.name.endsWith(".md")).map((e) => basename(e.name, ".md")));
  for (const entry of entries) {
    const path = join(dir, entry.name);
    const name = basename(entry.name, extname(entry.name));
    if (entry.isDirectory()) await removeBanners(path);
    else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name) && (name === "banner" || pages.has(name))) await rm(path);
  }
}

const work = await mkdtemp(join(tmpdir(), "blogpaper-screenshots-"));
const servers = {};
let browser;
try {
  browser = await chromium.launch();
  const bareSource = join(work, "bare-src");
  await cp(exampleSite, bareSource, {
    recursive: true,
    filter: (src) => !/[/\\](public|resources)$|\.hugo_build\.lock$/.test(src),
  });
  await removeBanners(join(bareSource, "content"));

  for (const [site, source] of [["demo", exampleSite], ["bare", bareSource]]) {
    const output = join(work, site);
    servers[site] = await serve(output);
    build(source, output, servers[site].address().port);
  }

  const page = await browser.newPage({ viewport, colorScheme: "light", deviceScaleFactor: 1 });
  for (const capture of captures) {
    await page.goto(`http://127.0.0.1:${servers[capture.site].address().port}${capture.path}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const shot = await page.screenshot({ animations: "disabled", caret: "hide" });
    for (const { file, width } of capture.outputs) {
      const image = width ? sharp(shot).resize({ width, kernel: "lanczos3" }) : sharp(shot);
      const data = await encoders[extname(file)](image).toBuffer();
      await writeFile(join(images, file), data);
      console.log(`${file}: ${(data.length / 1024).toFixed(0)} KiB`);
    }
  }
} finally {
  await browser?.close();
  for (const server of Object.values(servers)) server.close();
  await rm(work, { recursive: true, force: true });
}
