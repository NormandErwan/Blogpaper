---
title: Customise the CSS
subtitle: Your own styles and the theme's CSS custom properties
weight: 150
---

Add your own CSS or SCSS files to your site's `assets/css/` folder: the theme loads them after its own styles.

<!--more-->

```bash
.
└── assets
    └── css
        ├── custom1.css
        ├── custom2.scss
        └── ...
```

To change a colour, a size or a spacing, override the theme's CSS custom properties in one of these files:

```css
:root {
  --summary__banner-max-height: 40rem;
}
```

The custom properties of each feature are on its page:

- `--summary__banner-*` and `--header--main-min-height`: [Banners]({{< ref "banners" >}})
- `--toc-*`: [Table of contents]({{< ref "table-of-contents" >}})
- `--prev-next-*`: [Previous and next posts]({{< ref "previous-and-next-posts" >}})
- `--archives__*`: [Archive page]({{< ref "archive-page" >}})
- `--alert--<type>-color`: [Alerts]({{< ref "alerts" >}})
- `--table-cell-padding`: [Tables]({{< ref "tables" >}})

The fonts are two custom properties:

- `--font-family`: the text, by default Georgia, then other serif fonts.
- `--font-family-metadata`: the menu, the dates and the captions, by default `system-font, system-ui, sans-serif`. `system-font` is the first installed of the macOS, Windows, Ubuntu and Android fonts its `@font-face` lists; `system-ui` and `sans-serif` apply when none is installed.

The colours and the other properties of the whole theme are the custom properties at the top of [`assets/css/blogpaper.scss`](https://github.com/NormandErwan/Blogpaper/blob/main/assets/css/blogpaper.scss).
