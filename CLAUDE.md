# CLAUDE.md

## Session Bootstrap

`.claude/CLAUDE.md` and `.claude/skills/` are regenerated automatically at every session start by
`.claude/hooks/session-start.sh`, which pulls them fresh from https://github.com/NormandErwan/Claude.
They are never committed here (see `.gitignore`) - no manual sync step needed.

BEFORE any response, plan or action:

1. Read and follow `.claude/CLAUDE.md`.
   If the file cannot be read, stop and report the error before proceeding.

## Project

Blogpaper is a Hugo theme (Hugo extended + Dart Sass, versions pinned in the workflow's `env`). Build the example site to check a change:

```bash
cd exampleSite
hugo --panicOnWarning --themesDir ../..
```

CI (`.github/workflows/gh-pages.yml`) runs the same build on every PR and deploys `main` to GitHub Pages.
