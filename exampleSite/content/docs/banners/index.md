---
title: Banners
subtitle: The image on top of each page and of each card
weight: 20
banner:
  src: banner.jpg
  caption: Anton Sulsky
  href: https://unsplash.com/photos/YcfCXxo7rpc
---

A banner image shows on top of a page and of its card on the lists. This page has one, with a caption and a link; the other documentation pages set no banner.

<!--more-->

## Add a banner

Add banner images on your pages, you can either:

- Add a `banner.jpg` image next to a `index.md` or `_index.md` page.
- Add a `<page-filename>.jpg` image next to a `<page-filename>.md` page.
- Add no image to use the banner of the parent page.
- Use another image of the page with `banner.src` in its front matter, see [Front matter](#front-matter).

- Set no banner by adding to the front matter of the page:

    ```yml
    banner: false
    ```

For example, see the Blogpaper's [example site](https://github.com/NormandErwan/Blogpaper/tree/main/exampleSite):

```bash
.
└── content
    ├── posts
    |   ├── rich-content
    |   |   ├── banner.jpg
    |   |   └── index.md # Use banner.jpg
    |   ├── _index.md # No banner.jpg, use the parent banner: ../banner.jpg
    |   ├── emoji-support.md # Use emoji-support.jpg
    |   ├── emoji-support.jpg
    |   └── ...
    ├── _index.md # Use banner.jpg
    ├── about.md # Use about.jpg
    ├── about.jpg
    └── banner.jpg
```

You can download free images on sites like [Lorem Picsum](https://picsum.photos/) or
[other](https://alternativeto.net/software/unsplash/).

## Front matter

Add to the [front matter](https://gohugo.io/content-management/front-matter/) of your pages:

```yml
banner:
  src: <banner-filename>.jpg # Optional, the filename of the banner, by default <page-filename>.jpg or banner.jpg
  caption: # Optional, the caption of the banner
  href: # Optional, a link on the caption
  alt: # Optional, the alternative text of the banner; empty by default as the banner is decorative
```

To set no banner on a whole section, add to its `_index.md`, as this documentation does:

```yml
cascade:
  - banner: false
```

## Banner height

Override these CSS custom properties, see [Customise the CSS]({{< ref "customise-the-css" >}}):

| Custom property | Default | Description |
|---|---|---|
| `--summary__banner-min-height` | `10rem` | Minimum height of banners on list/homepage cards |
| `--summary__banner-max-height` | `30rem` | Maximum height of banners on list/homepage cards |
| `--header--main-min-height` | `0rem` | Minimum height of the full-page header banner |

Example:

```css
:root {
  --summary__banner-min-height: 20rem;
  --summary__banner-max-height: 40rem;
  --header--main-min-height: 50rem;
}
```
