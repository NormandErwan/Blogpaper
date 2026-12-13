---
title: Syntax highlighting
subtitle: Code colours that follow the light or dark mode
weight: 130
---

Code blocks follow the reader's light or dark mode, as the ones on this page do: switch your system's mode to see them change.

<!--more-->

To make code blocks follow the light or dark mode, add to your site configuration:

```yml
markup:
  highlight:
    noClasses: false
```

The theme then colours code with `github` in light mode and `github-dark` in dark mode. Both meet WCAG AA contrast.

To use other colours, copy `assets/css/_chroma-light.scss` or `_chroma-dark.scss` to your site's `assets/css/` folder. Then run the `hugo gen chromastyles` command written in its first lines, with another `--style`, and replace the file's rules with its output.

Without `noClasses: false`, Hugo colours code with `markup.highlight.style`, the same in both modes. Its default (`monokai`) fails WCAG AA contrast: set a style that passes, such as `github-dark`.
