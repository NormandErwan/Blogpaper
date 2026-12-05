# Backlog

Work not done yet, one `###` section per plan or task. Format and rules: the `backlog` skill.

## Conventions

- Tracker: BACKLOG.md
- New tasks: add without asking
- Finished task: delete its section
- Finished plan: delete its section
- Owner steps: on
- Extra fields: none

## Plans

### modernise-theme: Bring Blogpaper up to current Hugo blog themes
- **Goal:** Blogpaper offers the no-JavaScript features that current Hugo versions and popular blog themes (PaperMod, Ananke, Blowfish, Stack, Archie) offer.
- **Done when:**
  - [ ] Every task below is done or dropped.
  - [ ] The theme still ships no JavaScript, except opt-in features whose task says otherwise.
- **Tasks:**
  - [ ] add-i18n-strings
  - [ ] add-image-render-hook
  - [ ] add-alert-callouts
  - [ ] add-heading-anchors
  - [ ] use-css-code-highlighting
  - [ ] wrap-tables-for-mobile
  - [ ] add-reading-time
  - [ ] add-prev-next-links
  - [ ] add-table-of-contents
  - [ ] add-related-posts
  - [ ] add-archive-page
  - [ ] add-avif-banners
  - [ ] add-server-side-math

### grow-adoption: Make the theme easier to find, try and install
- **Goal:** A Hugo user who finds Blogpaper can see what it does, start a site from it in minutes, and install it the way current Hugo docs recommend.
- **Done when:**
  - [ ] Every task below is done or dropped.
- **Tasks:**
  - [ ] support-hugo-module
  - [ ] publish-documentation-site
  - [ ] create-starter-repo
  - [ ] refresh-gallery-screenshots

## Tasks

### measure-banner-cls: Re-measure layout shift with sized banners
- **Status:** ready
- **Context:** The audit measured a cumulative layout shift of 0.053 on the homepage. #29 added `width`/`height` to raster banners and `height: auto` to `.banner img`, but Lighthouse was not rerun afterwards.
- **Next:** Build the example site, serve it, and run Lighthouse (performance category) on `/` and `/posts/markdown-syntax/`.
- **Done when:**
  - [ ] Cumulative layout shift on `/` is measured and recorded in the PR or commit that closes this task.
  - [ ] If it is still above 0.1, the remaining shifting element is identified and fixed.

### add-i18n-strings: Make the theme's interface strings translatable
- **Status:** ready
- **Context:** Templates hard-code English strings (`Skip to content` in `layouts/baseof.html`, `Site navigation` in `layouts/_partials/nav.html`, and others), so a non-English site must override whole templates. Ananke, Blowfish and Stack ship `i18n/` files. The option tasks of the `modernise-theme` plan add new strings and depend on this one.
- **Next:** List every user-visible string and `aria-label` in `layouts/`, then move them to `i18n/en.yaml` and call them with `T`.
- **Done when:**
  - [ ] No user-visible English string is left in `layouts/`.
  - [ ] `i18n/en.yaml` and `i18n/fr.yaml` exist.
  - [ ] The README explains how a site overrides or adds a language.
  - [ ] `hugo --minify --panicOnWarning` passes on the example site.

### add-image-render-hook: Serve Markdown images as responsive images
- **Status:** ready
- **Context:** Banners are WebP `srcset` variants (`layouts/_partials/banner-figure.html`), but images in content (`![alt](image.jpg)`) are served as is, with no `width`/`height`, lazy loading or variants. A theme image render hook (`layouts/_markup/render-image.html`) fixes this and also publishes the image, which #33's `publishResources: false` needs on Hugo < 0.171. Hugo docs: https://gohugo.io/render-hooks/images/.
- **Next:** Read the Hugo image render hook docs, then factor the variant logic of `banner-figure.html` into a partial both can call.
- **Done when:**
  - [ ] A page-bundle image in Markdown is served as WebP variants with `srcset`, `sizes`, `width`, `height` and `loading="lazy"`.
  - [ ] Remote images and SVG still render.
  - [ ] The README's `publishResources` section no longer needs the `useEmbedded: always` setting, or says when it still does.
  - [ ] The example site has a Markdown image, and `hugo --minify --panicOnWarning` passes on Hugo 0.158 and the pinned version.

### add-alert-callouts: Render GitHub-style alerts as callouts
- **Status:** ready
- **Context:** Hugo's blockquote render hook exposes `> [!NOTE]`-style alerts (`.Type == "alert"`), the syntax GitHub and Obsidian use. Archie and Blowfish offer callouts. CSS only, no JavaScript. Hugo docs: https://gohugo.io/render-hooks/blockquotes/.
- **Next:** Add `layouts/_markup/render-blockquote.html` handling the five GitHub alert types, styled in `assets/css/blogpaper.scss`.
- **Done when:**
  - [ ] `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION` render as distinct callouts in light and dark mode, meeting WCAG AA contrast.
  - [ ] Callout titles come from the i18n files when they exist.
  - [ ] Plain blockquotes render as before.
  - [ ] The example site's style guide shows each alert.

### add-heading-anchors: Add anchor links to headings
- **Status:** ready
- **Context:** Readers cannot link to a section without reading the HTML. Hugo's heading render hook can add an anchor link, no JavaScript. Hugo docs: https://gohugo.io/render-hooks/headings/.
- **Next:** Add `layouts/_markup/render-heading.html` with an accessible anchor link (visible on hover and focus).
- **Done when:**
  - [ ] Each content heading has a link to its own `id`, reachable by keyboard and named for screen readers.
  - [ ] Heading text and ids are unchanged.
  - [ ] `hugo --minify --panicOnWarning` passes.

### use-css-code-highlighting: Make code highlighting follow the dark mode
- **Status:** ready
- **Context:** Hugo writes highlight colours inline, so the theme's `prefers-color-scheme` dark mode cannot change them: the example site uses `github-dark` in both modes (README "Syntax highlighting" section). With `markup.highlight.noClasses: false`, the theme can ship a light and a dark Chroma stylesheet. A theme cannot set `markup`, so sites must set the option themselves.
- **Next:** Generate light and dark stylesheets with `hugo gen chromastyles`, pick styles that meet WCAG AA, and load them in `assets/css/blogpaper.scss` under `prefers-color-scheme`.
- **Done when:**
  - [ ] With `noClasses: false`, code blocks switch between a light and a dark style with the system setting.
  - [ ] Both styles meet WCAG AA contrast (4.5:1).
  - [ ] The README's syntax highlighting section is updated, and the example site uses the new setting.

### wrap-tables-for-mobile: Let wide tables scroll on narrow screens
- **Status:** ready
- **Context:** A wide Markdown table overflows the page on mobile. Hugo's table render hook can wrap it in a scrollable container. Hugo docs: https://gohugo.io/render-hooks/tables/.
- **Next:** Add `layouts/_markup/render-table.html` wrapping the table in a focusable, labelled container with `overflow-x: auto`.
- **Done when:**
  - [ ] On a 375 px wide viewport, a wide table in the example site scrolls inside its container and the page does not scroll horizontally.
  - [ ] The scroll container is keyboard-reachable and named for screen readers.
  - [ ] Table alignment from Markdown is kept.

### add-reading-time: Show the reading time of posts, as an option
- **Status:** ready
- **Blocked by:** add-i18n-strings
- **Context:** PaperMod and Ananke show a reading time; Hugo provides `.ReadingTime`. The owner asked that it be an option a theme user can easily turn off or change.
- **Next:** Add a `reading-time` partial next to the date in the page header.
- **Done when:**
  - [ ] A site param turns it on or off for the whole site, and a front matter param of the same name overrides it on a page.
  - [ ] The markup lives in its own partial, so a site can replace it from its own `layouts/_partials/`.
  - [ ] The text comes from the i18n files, with plural forms.
  - [ ] The README documents the param, its default and how to override the partial.

### add-prev-next-links: Link to the previous and next posts, as an option
- **Status:** ready
- **Blocked by:** add-i18n-strings
- **Context:** PaperMod and Bear Blog link to the previous and next posts; Hugo provides `.PrevInSection` and `.NextInSection`. The owner asked that it be an option a theme user can easily turn off or change.
- **Next:** Add a `prev-next` partial at the end of `layouts/page.html`, inside a labelled `nav`.
- **Done when:**
  - [ ] A site param turns it on or off for the whole site, and a front matter param of the same name overrides it on a page.
  - [ ] The markup lives in its own partial, so a site can replace it from its own `layouts/_partials/`.
  - [ ] Labels come from the i18n files.
  - [ ] The README documents the param, its default and how to override the partial.

### add-table-of-contents: Show a table of contents on long posts, as an option
- **Status:** ready
- **Blocked by:** add-i18n-strings
- **Context:** PaperMod and Archie show a table of contents. Hugo provides `.TableOfContents`; a native `<details>` element keeps it collapsible without JavaScript. The owner asked that it be an option a theme user can easily turn off or change.
- **Next:** Add a `toc` partial shown when the page has at least a configurable number of headings.
- **Done when:**
  - [ ] A site param turns it on or off for the whole site, and a front matter param of the same name overrides it on a page.
  - [ ] The minimum number of headings is a param.
  - [ ] The markup lives in its own partial, so a site can replace it from its own `layouts/_partials/`.
  - [ ] The README documents the params, their defaults and how to override the partial.

### add-related-posts: Suggest related posts, as an option
- **Status:** ready
- **Blocked by:** add-i18n-strings
- **Context:** PaperMod suggests related posts; Hugo computes them with `.Site.RegularPages.Related` and the `related` configuration (https://gohugo.io/content-management/related-content/). The owner asked that it be an option a theme user can easily turn off or change.
- **Next:** Add a `related` partial after the post, reusing the summary card style, with a param for the number of posts.
- **Done when:**
  - [ ] A site param turns it on or off for the whole site, and a front matter param of the same name overrides it on a page.
  - [ ] The number of posts is a param.
  - [ ] The markup lives in its own partial, so a site can replace it from its own `layouts/_partials/`.
  - [ ] The README documents the params, their defaults and how to tune Hugo's `related` configuration.

### add-archive-page: Add a year-grouped archive page
- **Status:** ready
- **Blocked by:** add-i18n-strings
- **Context:** PaperMod offers an archive page listing every post by year. Paginated summaries with large banners make old posts hard to find.
- **Next:** Add an `archives` layout a site selects with `layout: archives` in a content file, grouping posts with `GroupByDate "2006"`.
- **Done when:**
  - [ ] A page with `layout: archives` lists every regular page of `mainSections`, grouped by year, newest first.
  - [ ] The example site has an archive page linked from its menu.
  - [ ] The README explains how to add it.

### add-avif-banners: Serve banners as AVIF with a WebP fallback
- **Status:** needs owner: raise the minimum Hugo version to 0.162, or keep 0.158 and make AVIF opt-in
- **Context:** Hugo encodes AVIF since 0.162 (https://gohugo.io/configuration/imaging/#avif); the theme requires 0.158. AVIF banners are smaller than WebP, but each variant adds build time. A `<picture>` element keeps WebP as the fallback.
- **Next:** Once the owner decides, measure the example site's output size and build time with AVIF variants.
- **Done when:**
  - [ ] Banners are served in a `<picture>` with AVIF and WebP sources.
  - [ ] Output size and build time, before and after, are recorded in the PR.
  - [ ] `hugo.toml`, `theme.toml` and the README state the minimum Hugo version that results.

### add-server-side-math: Render math at build time, as an option
- **Status:** ready
- **Context:** Hugo's `transform.ToMath` renders LaTeX math to MathML/HTML at build time, through a passthrough render hook (https://gohugo.io/content-management/mathematics/), so readers need no JavaScript. It needs the KaTeX stylesheet and fonts. The owner asked that it be an option a theme user can easily turn off or change.
- **Next:** Add a passthrough render hook calling `transform.ToMath`, and load the KaTeX CSS only on pages that contain math.
- **Done when:**
  - [ ] Inline and block math render with no JavaScript in the page.
  - [ ] A site param turns math on or off, and a front matter param of the same name overrides it on a page.
  - [ ] The KaTeX CSS and fonts are served from the site, not a CDN, and only on pages with math.
  - [ ] The README documents the params and the `passthrough` markup settings a site must add.

### support-hugo-module: Make the theme installable as a Hugo module
- **Status:** ready
- **Context:** The README documents a git copy or submodule. Ananke and Blowfish also document installing as a Hugo module, the method current Hugo docs recommend, which needs a `go.mod` at the theme root.
- **Next:** Run `hugo mod init github.com/NormandErwan/Blogpaper` at the repository root and test importing the module from a scratch site.
- **Done when:**
  - [ ] A scratch site with `module.imports` pointing to the theme builds with `hugo --panicOnWarning`.
  - [ ] The README documents the module install next to the existing method.

### publish-documentation-site: Document every feature on the demo site
- **Status:** ready
- **Context:** Blowfish, Congo, Ananke and Stack each have a documentation site. Blogpaper's documentation is the README; its demo (https://normanderwan.github.io/Blogpaper/) is the example site. Turning the example site into documentation keeps one site to maintain.
- **Next:** Draft a `docs` section in `exampleSite/content/` with one page per feature, each showing the feature it describes.
- **Done when:**
  - [ ] Each configuration param and front matter field in the README has a page on the demo site, showing it in use.
  - [ ] The README links to these pages instead of duplicating them, or states which one is the source of truth.
  - [ ] The demo site's menu links to the documentation.

### create-starter-repo: Publish a starter repository for new sites
- **Status:** ready
- **Blocked by:** support-hugo-module
- **Context:** Stack offers a template repository (hugo-theme-stack-starter) with the theme as a module and a deploy workflow, so a user starts a site in one click. The session can only create private repositories, so publishing it is an owner step.
- **Next:** Create the private repository `NormandErwan/blogpaper-starter` with a minimal site importing the theme as a module and a GitHub Pages workflow.
- **Done when:**
  - [ ] The starter builds in CI and deploys to GitHub Pages.
  - [ ] Renovate keeps its Hugo version and theme module up to date.
  - [ ] The theme's README links to it.
- **Owner steps:** after the starter's first green CI run
  1. Make the repository public and a template: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=public -F is_template=true`
     - Check: https://github.com/NormandErwan/blogpaper-starter shows a "Use this template" button.
     - Undo: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=private -F is_template=false`

### refresh-gallery-screenshots: Refresh the gallery screenshots and README images
- **Status:** ready
- **Context:** `images/screenshot.png` (1500 × 1000), `images/tn.png` (900 × 600), `images/post-page.gif` and the `after-install-*` images predate the 2026 redesign. The Hugo themes gallery shows the first two (3:2 ratio, minimum sizes in https://github.com/gohugoio/hugoThemesSiteBuilder). Best done last in the `modernise-theme` plan, once visible features land.
- **Next:** Script the captures with Playwright on the built example site, at the gallery's sizes.
- **Done when:**
  - [ ] Every image in `images/` shows the current demo, at the gallery's ratio and minimum sizes.
  - [ ] The capture script is committed, so the next refresh is one command.
