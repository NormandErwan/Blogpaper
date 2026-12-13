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
  - [x] publish-documentation-site
  - [ ] create-starter-repo
  - [x] refresh-gallery-screenshots
  - [ ] tag-module-release

## Tasks

### create-starter-repo: Publish a starter repository for new sites
- **Status:** ready
- **Blocked by:** tag-module-release
- **Context:** Stack offers a template repository (hugo-theme-stack-starter) with the theme as a module and a deploy workflow, so a user starts a site in one click. The session can only create private repositories, so publishing it is an owner step. The owner chose (2026-12-13) to build it on the `/v2` path, pinned to a `main` pseudo-version until `v2.0.0` is tagged.
- **Next:** Once the `/v2` module path is on `main`, create the private repository `NormandErwan/blogpaper-starter` with a minimal site importing the theme as a module and a GitHub Pages workflow.
- **Done when:**
  - [ ] The starter builds in CI and deploys to GitHub Pages.
  - [ ] Renovate keeps its Hugo version and theme module up to date.
  - [ ] The theme's README links to it.
- **Owner steps:** after the starter's first green CI run
  1. Make the repository public and a template: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=public -F is_template=true`
     - Check: https://github.com/NormandErwan/blogpaper-starter shows a "Use this template" button.
     - Undo: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=private -F is_template=false`

### tag-module-release: Release v2.0.0 so module installs get the current theme
- **Status:** owner steps pending
- **Context:** Go resolves a module import to the latest semver tag, not to `main`. The latest tag is `v1.0.4` (2021-02-04), so `hugo mod get github.com/NormandErwan/Blogpaper` installs the 2021 theme until a newer tag exists: seen when a scratch site fetched the module before `go.mod` was merged. The owner chose `v2.0.0` (2026-12-13), last in the backlog. From v2 on, Go requires the module path `github.com/NormandErwan/Blogpaper/v2` (https://go.dev/ref/mod#major-version-suffixes). The session cannot push tags, so the tag is an owner step.
- **Next:** Once `v2.0.0` is tagged, run `hugo mod get github.com/NormandErwan/Blogpaper/v2` in a scratch site and build it. Before the tag, a scratch site built from `go get github.com/NormandErwan/Blogpaper/v2@<commit>` on the PR branch (pseudo-version `v2.0.0-...`); `hugo mod get` without a version fails until `main` or a tag carries the `/v2` path.
- **Done when:**
  - [x] `go.mod` and the README use the `/v2` module path.
  - [ ] `hugo mod get github.com/NormandErwan/Blogpaper/v2` in a scratch site resolves to `v2.0.0`, and the site builds with `hugo --panicOnWarning`.
- **Owner steps:** after the PR changing the module path merges
  1. Tag `main` as `v2.0.0`: `gh api repos/NormandErwan/Blogpaper/git/refs -f ref=refs/tags/v2.0.0 -f sha="$(gh api repos/NormandErwan/Blogpaper/commits/main --jq .sha)"`
     - Check: `gh api repos/NormandErwan/Blogpaper/git/refs/tags/v2.0.0 --jq .object.sha` prints the same SHA as `gh api repos/NormandErwan/Blogpaper/commits/main --jq .sha`.
     - Undo: `gh api -X DELETE repos/NormandErwan/Blogpaper/git/refs/tags/v2.0.0`. Once a site has fetched the version, the Go module proxy keeps serving it, so a wrong tag is then fixed with `v2.0.1`, not by deleting it.

### fix-metadata-font-fallback: Give the metadata font a generic fallback
- **Status:** ready
- **Context:** `--font-family-metadata` in `assets/css/blogpaper.scss` is `system-font`, an `@font-face` whose `src` lists only `local()` fonts (Segoe UI, Ubuntu, Roboto, Tahoma...) with no generic family after it. A system with none of them shows the menu, dates and captions in the browser's default serif (Times): seen on Linux when capturing the README images. Whether macOS still matches `.SFNSText-Regular` is not checked.
- **Next:** Set `--font-family-metadata` to `system-font, system-ui, sans-serif` (or `system-ui` alone, dropping the `@font-face`), then compare the header on Linux without the listed fonts.
- **Done when:**
  - [ ] Without any of the `local()` fonts installed, the menu and dates render in a sans-serif font.
  - [ ] The `customise-the-css` docs page describes the new default value.
