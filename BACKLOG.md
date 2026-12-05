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

### measure-banner-cls: Re-measure layout shift with sized banners
- **Status:** ready
- **Context:** The audit measured a cumulative layout shift of 0.053 on the homepage. #29 added `width`/`height` to raster banners and `height: auto` to `.banner img`, but Lighthouse was not rerun afterwards.
- **Next:** Build the example site, serve it, and run Lighthouse (performance category) on `/` and `/posts/markdown-syntax/`.
- **Done when:**
  - [ ] Cumulative layout shift on `/` is measured and recorded in the PR or commit that closes this task.
  - [ ] If it is still above 0.1, the remaining shifting element is identified and fixed.
