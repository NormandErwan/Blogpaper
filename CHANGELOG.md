# Changelog

What sites using the theme need to know about each version: breaking changes first, then highlights.

A pull request whose change sites notice adds a line under `## [Unreleased]`. Before tagging a version, rename that
heading to `## [X.Y.Z] - YYYY-MM-DD`, the format of [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [2.0.1] - 2026-12-26

### Highlights

- New sites can start from the [Blogpaper starter](https://github.com/NormandErwan/blogpaper-starter) template: the
  theme as a Hugo module, a GitHub Pages workflow, and Renovate pull requests for new theme and Hugo versions.

## [2.0.0] - 2026-12-13

### Breaking changes

- The theme is a Hugo module published under `github.com/NormandErwan/Blogpaper/v2`: change the module path in your
  site configuration, then run `hugo mod get -u` (see the README's Upgrade section).
- Hugo 0.162.0 or later is required.
- Layouts use the Hugo 0.146+ template system: a site that overrides theme templates must move them to the new names
  (`_partials`, `_shortcodes`, `_markup`, `home.html`, `page.html`).

### Highlights

- Responsive images: banners, Markdown images and `figure` images are served as AVIF with a WebP fallback, with
  `srcset`.
- A collapsible table of contents on long pages, a year-grouped archive page, and links to the previous and next posts.
- Reading time of pages, as an option; a section can set its own page size with `pagerSize`.
- Interface strings and pagination labels are translatable.
- GitHub-style alerts render as callouts; each Markdown heading links to its own id.
- Code highlighting follows the dark mode; wide tables scroll on narrow screens.
- Accessibility and SEO fixes: contrast, banner overlay and alt text, valid JSON-LD, social image and favicon.
