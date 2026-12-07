# CLAUDE.md

## Session Bootstrap

`.claude/CLAUDE.md` and `.claude/skills/` are regenerated automatically at every session start by
`.claude/hooks/session-start.sh`, which pulls them fresh from https://github.com/NormandErwan/Claude.
They are never committed here (see `.gitignore`) - no manual sync step needed.

BEFORE any response, plan or action:

1. Read and follow `.claude/CLAUDE.md`.
   If the file cannot be read, stop and report the error before proceeding.

## Project

Blogpaper is a Hugo theme (Hugo + Dart Sass, versions pinned in the workflow's `env`). Build the example site to check a change:

```bash
cd exampleSite
hugo --panicOnWarning --themesDir ../..
```

CI (`.github/workflows/gh-pages.yml`) runs the same build on every PR and deploys `main` to GitHub Pages.

### Layout

- `layouts/`: `baseof.html` and page templates; `_partials/`, `_markup/` (render hooks), `_shortcodes/`.
- `assets/css/blogpaper.scss`: the only stylesheet; colours and fonts are CSS variables in `:root`. `normalize.css/` is vendored: never edit it.
- `i18n/en.yaml`, `i18n/fr.yaml`: every user-visible string.
- `exampleSite/`: the demo site CI builds and deploys; its content shows each feature.
- `hugo.toml` (theme config, minimum Hugo version) and `theme.toml` (gallery metadata, `features` list).

### Conventions

- New user-visible string -> a key in every `i18n/*.yaml`, read with `{{ T "key" | default "English text" }}`.
- No JavaScript in the theme. A feature that needs it -> ask first.
- Templates use Hugo's current names (`_partials`, `_shortcodes`, `_markup`, `home.html`, `page.html`); copied embedded templates name the Hugo version they come from in a comment.
- Writing or editing docs (README, comments, PR bodies, `BACKLOG.md`) -> follow `write-documents`:
  - Give only what the reader needs to use the theme: no history, no idea said twice, no mechanism the reader does not act on.
  - One user action per step or sentence; keep step-by-step instructions as steps.
  - Shorten only the text the task touches; leave the owner's other text as written.
- New or changed feature -> update its `README.md` section, its demo in `exampleSite/`, and `theme.toml` `features` when it is a headline feature.
- Raising the minimum Hugo version -> change `hugo.toml` `[module.hugoVersion]` and say why in the PR.
- Colour choices meet WCAG AA contrast.
- Work not done yet lives in `BACKLOG.md` (plans and tasks).
