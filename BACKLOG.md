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

### grow-adoption: Make the theme easier to find, try and install
- **Goal:** A Hugo user who finds Blogpaper can see what it does, start a site from it in minutes, and install it the way current Hugo docs recommend.
- **Done when:**
  - [ ] Every task below is done or dropped.
- **Tasks:**
  - [x] support-hugo-module
  - [ ] publish-documentation-site
  - [ ] create-starter-repo
  - [ ] refresh-gallery-screenshots
  - [ ] tag-module-release

## Tasks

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
- **Blocked by:** tag-module-release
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
- **Context:** `images/screenshot.png` (1500 × 1000), `images/tn.png` (900 × 600), `images/post-page.gif` and the `after-install-*` images predate the 2026 redesign. The Hugo themes gallery shows the first two (3:2 ratio, minimum sizes in https://github.com/gohugoio/hugoThemesSiteBuilder). The `modernise-theme` plan is finished, so the demo now shows every planned feature.
- **Next:** Script the captures with Playwright on the built example site, at the gallery's sizes.
- **Done when:**
  - [ ] Every image in `images/` shows the current demo, at the gallery's ratio and minimum sizes.
  - [ ] The capture script is committed, so the next refresh is one command.

### tag-module-release: Release v2.0.0 so module installs get the current theme
- **Status:** ready
- **Context:** Go resolves a module import to the latest semver tag, not to `main`. The latest tag is `v1.0.4` (2021-02-04), so `hugo mod get github.com/NormandErwan/Blogpaper` installs the 2021 theme until a newer tag exists: seen when a scratch site fetched the module before `go.mod` was merged. The owner chose `v2.0.0` (2026-12-13), last in the backlog. From v2 on, Go requires the module path `github.com/NormandErwan/Blogpaper/v2` (https://go.dev/ref/mod#major-version-suffixes). The session cannot push tags, so the tag is an owner step.
- **Next:** Change the module path to `github.com/NormandErwan/Blogpaper/v2` in `go.mod` and in the README's Install and Upgrade sections, then test a scratch site importing that path from the pushed branch.
- **Done when:**
  - [ ] `go.mod` and the README use the `/v2` module path.
  - [ ] `hugo mod get github.com/NormandErwan/Blogpaper/v2` in a scratch site resolves to `v2.0.0`, and the site builds with `hugo --panicOnWarning`.
- **Owner steps:** after the PR changing the module path merges
  1. Tag `main` as `v2.0.0`: `gh api repos/NormandErwan/Blogpaper/git/refs -f ref=refs/tags/v2.0.0 -f sha="$(gh api repos/NormandErwan/Blogpaper/commits/main --jq .sha)"`
     - Check: `gh api repos/NormandErwan/Blogpaper/git/refs/tags/v2.0.0 --jq .object.sha` prints the same SHA as `gh api repos/NormandErwan/Blogpaper/commits/main --jq .sha`.
     - Undo: `gh api -X DELETE repos/NormandErwan/Blogpaper/git/refs/tags/v2.0.0`. Once a site has fetched the version, the Go module proxy keeps serving it, so a wrong tag is then fixed with `v2.0.1`, not by deleting it.
