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
- **Status:** blocked: the session cannot create a repository (HTTP 403 "Resource not accessible by integration"); waits on owner step 1
- **Context:** Stack offers a template repository (hugo-theme-stack-starter) with the theme as a module and a deploy workflow, so a user starts a site in one click. The session cannot create repositories (HTTP 403), so creating and publishing it are owner steps. The deploy job fails until Pages is enabled (owner step 3). The owner chose (2026-12-13) to build it on the `/v2` path; it pins `v2.0.0`, tagged 2026-12-13. A session built the starter (hugo.yaml, a hello-world post, the archives page, a Pages workflow mirroring the theme's `gh-pages.yml` with `actions/setup-go` and `actions/configure-pages` for the baseURL, Renovate config, README, MIT license); it built locally with Hugo 0.172.0 and `--panicOnWarning`.
- **Next:** Once `NormandErwan/blogpaper-starter` exists, attach it to the session and push the starter to `main`; if the session that built it is gone, rebuild it from the Context.
- **Done when:**
  - [ ] The starter builds in CI and deploys to GitHub Pages.
  - [ ] Renovate keeps its Hugo version and theme module up to date.
  - [ ] The theme's README links to it.
- **Owner steps:**
  1. Now, create the empty private repository: `gh api user/repos -f name=blogpaper-starter -F private=true`
     - Check: `gh api repos/NormandErwan/blogpaper-starter --jq .private` prints `true`.
     - Undo: `gh api -X DELETE repos/NormandErwan/blogpaper-starter` (needs the `delete_repo` scope).
  2. Once the `build` job passes on the starter's `main`, make the repository public and a template: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=public -F is_template=true`
     - Check: https://github.com/NormandErwan/blogpaper-starter shows a "Use this template" button.
     - Undo: `gh api -X PATCH repos/NormandErwan/blogpaper-starter -f visibility=private -F is_template=false`
  3. Enable GitHub Pages from Actions: `gh api repos/NormandErwan/blogpaper-starter/pages -f build_type=workflow`, then re-run the failed `deploy` job: `gh run rerun --failed -R NormandErwan/blogpaper-starter "$(gh run list -R NormandErwan/blogpaper-starter -L 1 --json databaseId --jq '.[0].databaseId')"`
     - Check: https://normanderwan.github.io/blogpaper-starter/ shows the "Hello, world" post.
     - Undo: `gh api -X DELETE repos/NormandErwan/blogpaper-starter/pages`
