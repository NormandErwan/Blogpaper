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
  - [x] tag-module-release

## Tasks

### create-starter-repo: Publish a starter repository for new sites
- **Status:** owner steps pending
- **Context:** Stack offers a template repository (hugo-theme-stack-starter) with the theme as a module and a deploy workflow, so a user starts a site in one click. [blogpaper-starter](https://github.com/NormandErwan/blogpaper-starter) is public and a template, its GitHub Pages workflow passed on 2026-12-14. Renovate skipped its theme module, an `indirect` dependency in `go.mod`: fixed by [blogpaper-starter#2](https://github.com/NormandErwan/blogpaper-starter/pull/2). The owner chose (2026-12-21) to release v2.0.1 to check that Renovate brings a new theme version to the starter.
- **Next:** Once the owner steps are done, check the starter's pull requests for the two Renovate updates below. The theme update comes 3 days after the v2.0.1 tag at the earliest: the starter's `renovate.json` sets `minimumReleaseAge`.
- **Done when:**
  - [x] The starter builds in CI and deploys to GitHub Pages.
  - [ ] Renovate opens a starter pull request updating `github.com/NormandErwan/Blogpaper/v2` to v2.0.1, and one updating `HUGO_VERSION`.
  - [x] The theme's README links to it.
- **Owner steps:** after this pull request and blogpaper-starter#2 merge
  1. Give Renovate access to the starter: open https://github.com/apps/renovate, click **Configure**, pick **NormandErwan**, add `blogpaper-starter` under **Repository access**, click **Save**.
     - Check: within an hour, https://github.com/NormandErwan/blogpaper-starter/pulls lists a Renovate pull request updating `HUGO_VERSION`.
     - Undo: same page, remove `blogpaper-starter`, click **Save**.
  2. Tag `main` as `v2.0.1` and publish its release: `gh release create v2.0.1 --repo NormandErwan/Blogpaper --target main --title v2.0.1 --notes "New sites can start from the [Blogpaper starter](https://github.com/NormandErwan/blogpaper-starter) template: the theme as a Hugo module, a GitHub Pages workflow, and Renovate pull requests for new theme and Hugo versions. **Full diff**: https://github.com/NormandErwan/Blogpaper/compare/v2.0.0...v2.0.1"`
     - Check: `gh api repos/NormandErwan/Blogpaper/git/refs/tags/v2.0.1 --jq .object.sha` prints the same SHA as `gh api repos/NormandErwan/Blogpaper/commits/main --jq .sha`.
     - Undo: `gh release delete v2.0.1 --repo NormandErwan/Blogpaper --cleanup-tag --yes`. Once a site has fetched the version, the Go module proxy keeps serving it, so a wrong tag is then fixed with `v2.0.2`.

### automate-release-notes: Publish each version's release notes with release-please
- **Status:** needs owner: which repository's release-please setup to copy
- **Context:** The owner chose (2026-12-21) to defer this and to copy release-please from another of their repositories, not UnityXrefMaps (which builds its notes from `CHANGELOG.md` and its pull request list on a version tag, without release-please). The v2.0.0 release notes were written by hand in that format. release-please writes `CHANGELOG.md` from commit messages, while this repo's rule has each pull request add its own line to it: the two must be reconciled.
- **Next:** Read the release-please config and workflow of the repository the owner names, then propose how `CHANGELOG.md` is written under it.
- **Done when:**
  - [ ] Merging a release pull request tags the version and publishes its GitHub Release with notes.
  - [ ] `CLAUDE.md`'s changelog rule matches how `CHANGELOG.md` is now written.
