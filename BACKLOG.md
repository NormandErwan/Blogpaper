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
- **Status:** ready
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

### automate-release-notes: Publish each version's release notes with release-please
- **Status:** needs owner: which repository's release-please setup to copy
- **Context:** The owner chose (2026-12-21) to defer this and to copy release-please from another of their repositories, not UnityXrefMaps (which builds its notes from `CHANGELOG.md` and its pull request list on a version tag, without release-please). The v2.0.0 release notes were written by hand in that format. release-please writes `CHANGELOG.md` from commit messages, while this repo's rule has each pull request add its own line to it: the two must be reconciled.
- **Next:** Read the release-please config and workflow of the repository the owner names, then propose how `CHANGELOG.md` is written under it.
- **Done when:**
  - [ ] Merging a release pull request tags the version and publishes its GitHub Release with notes.
  - [ ] `CLAUDE.md`'s changelog rule matches how `CHANGELOG.md` is now written.
