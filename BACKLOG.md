# Backlog

Work not done yet, one `###` section per plan or task. Format and rules: the `backlog` skill.

## Conventions

- Tracker: BACKLOG.md
- New tasks: add without asking
- Finished task: delete its section
- Finished plan: delete its section
- Owner steps: on
- Extra fields: none

## Tasks

### stop-publishing-original-images: Stop publishing unused original banner images
- **Status:** ready
- **Context:** Since #26, banners are served as resized WebP variants (`layouts/_partials/banner-figure.html`), but Hugo still copies every original page-bundle image to the output (example site output grew from 2.5 MB to 5.9 MB). Pages no longer load the originals. Hugo's `build.publishResources: false` front matter option stops this, but it also stops resources a page may still link to directly (images in content), so it cannot be set blindly.
- **Next:** Check in the Hugo docs how `build.publishResources` and resource `.Publish` interact, then list which example-site resources are linked from content and which are only banners.
- **Done when:**
  - [ ] Original banner images that no page references are absent from the example site's `public/`.
  - [ ] Images linked from content still render (no 404 on `/posts/style-guide/`, `/posts/rich-content/`).
  - [ ] The README explains the option to theme users if they must set it themselves.
  - [ ] `hugo --minify --panicOnWarning` passes.
- **Out of scope:** Changing the banner widths or format chosen in #26.

### measure-banner-cls: Re-measure layout shift with sized banners
- **Status:** ready
- **Context:** The audit measured a cumulative layout shift of 0.053 on the homepage. #29 added `width`/`height` to raster banners and `height: auto` to `.banner img`, but Lighthouse was not rerun afterwards.
- **Next:** Build the example site, serve it, and run Lighthouse (performance category) on `/` and `/posts/markdown-syntax/`.
- **Done when:**
  - [ ] Cumulative layout shift on `/` is measured and recorded in the PR or commit that closes this task.
  - [ ] If it is still above 0.1, the remaining shifting element is identified and fixed.
