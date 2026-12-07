# Blogpaper

> A graphical newspaper like blog theme for Hugo.

See the [live demo](https://normanderwan.github.io/Blogpaper/):
[![Example of a homepage](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/screenshot.png)](https://normanderwan.github.io/Blogpaper/)

See the [style guide](https://normanderwan.github.io/Blogpaper/posts/style-guide/):
[![Example of a post page](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/post-page.gif)](https://normanderwan.github.io/Blogpaper/posts/style-guide/)

## Install

1. Install [Hugo](https://gohugo.io/installation/) 0.158.0 or later (any edition) and
   [Dart Sass](https://sass-lang.com/install/). New to Hugo? Follow its
   [quick start](https://gohugo.io/getting-started/quick-start/) first.
2. Add the theme to your site, and `theme: Blogpaper` to your `hugo.yaml`:

    ```bash
    git submodule add https://github.com/NormandErwan/Blogpaper themes/Blogpaper
    ```

3. Run `hugo server -D`. Pages have a flat grey header until you add [banners](#banners).

|                           After install homepage                           |                           After install post page                            |
|:--------------------------------------------------------------------------:|:----------------------------------------------------------------------------:|
| ![Example of a homepage after install](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/after-install-homepage.jpg) | ![Example of a post page after install](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/after-install-post-page.jpg) |

To upgrade: `git submodule update --remote themes/Blogpaper`.

## Configure

```yml
theme: Blogpaper
title: My blog
baseURL: https://example.com/
locale: en
copyright: # Optional, footer text; a default one is generated
menus:
  main: # Optional, top-right navigation links
    - name: About
      url: /about
params:
  description: # The site description, in a <meta> tag
  author:
    name: # Your name
  subtitleLength: 25 # Optional, words of the automatic page subtitle
  navHome: # Optional, the home link label, by default the site title
  twitterHandle: # Optional, your Twitter / X handle without the @
  datetimeFormat: ":date_long" # Optional, a Go layout or a localized token: https://gohugo.io/functions/time/format/
  favicon: # Optional, path from the site root, e.g. favicon.svg in your static folder
enableRobotsTXT: true # Optional
```

Front matter of a page:

```yml
subtitle: # Optional, shown below the title; omitted -> the first subtitleLength words; "" -> none
banner: # See Banners
```

Other settings, such as `mainSections`, `pagination.pagerSize` or
[summaries](https://gohugo.io/content-management/summaries/), are Hugo's own:
<https://gohugo.io/configuration/>.

## Banners

A page's banner is the first of:

1. the image named in its front matter;
2. `<page-filename>.jpg` next to `<page-filename>.md`, or `banner.jpg` next to `index.md` or
   `_index.md` (any image format);
3. the parent page's banner.

```yml
banner:
  src: photo.jpg # Optional, the image file
  caption: # Optional
  href: # Optional, a link on the caption
  alt: # Optional, empty by default as the banner is decorative
```

`banner: false` removes it. The [example site](exampleSite/content) shows each case. Free images:
[Lorem Picsum](https://picsum.photos/).

Banners are served as resized WebP images; social cards (Open Graph, Twitter / X, JSON-LD) use an
800 px wide JPEG. To publish only these and not the originals, add to your site configuration:

```yml
cascade:
  - build:
      publishResources: false
```

The `figure` shortcode and the theme's [Markdown images](#markdown-images) still publish their images.
A site's own `layouts/_markup/render-image.html` must publish them itself.

## Markdown images

Markdown images (`![alt](image.jpg)`) from page bundles or `assets` are served like banners, with
`width`, `height` and lazy loading; SVG, GIF and remote images as is. Override an attribute with
[Markdown attributes](https://gohugo.io/content-management/markdown-attributes/), e.g.
`{loading="eager"}` on the next line, which needs:

```yml
markup:
  goldmark:
    parser:
      wrapStandAloneImageWithinParagraph: false
      attribute:
        block: true
```

The `figure` shortcode's `width`, `height` and `loading` parameters override the theme's values.

## Alerts

GitHub-style alerts (`> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) render as
coloured callouts. Text after the type replaces the title: `> [!TIP] My own title`.

## Heading anchors

Each Markdown heading links to its own section; a `#` shows on hover and keyboard focus. To change
the markup, copy `layouts/_markup/render-heading.html` to your site.

## Syntax highlighting

Hugo's default code style (`monokai`) fails WCAG AA contrast, and a theme cannot set it. Add to your
site configuration a style that passes, such as `github-dark` or `modus-operandi`:

```yml
markup:
  highlight:
    style: github-dark
```

## Customise

- **CSS:** `.css` and `.scss` files in your site's `assets/` folder are added after the theme's. Colours,
  fonts and sizes are CSS custom properties in [`blogpaper.scss`](assets/css/blogpaper.scss), e.g.:

    ```css
    :root {
      --summary__banner-max-height: 40rem; /* banners of list cards, default 30rem */
      --header--main-min-height: 50rem;    /* page header, default 0rem */
      --alert--note-color: #0550ae;
    }
    ```

- **Text and languages:** interface strings come from [`i18n/`](i18n/), in English and French; dates
  are translated by Hugo. Set `locale` in `hugo.yaml`. To change a string or add a language, create
  `i18n/<language>.yaml` in your site with keys from [`i18n/en.yaml`](i18n/en.yaml); a missing key
  falls back to the theme's file, then to English.

## Troubleshooting

`SASS: failed to transform "blogpaper.scss"`: install [Dart Sass](https://sass-lang.com/install/) and
put it on your `PATH`. LibSass is not supported.

## Contribute

[Open an issue](https://github.com/NormandErwan/Blogpaper/issues/new) for a question or a design
suggestion. Pull requests from a feature branch of a fork are welcome. To run the example site:

```bash
cd exampleSite
hugo server --themesDir ../..
```

Its content is adapted from [hugoBasicExample](https://github.com/gohugoio/hugoBasicExample); images
are credited where used.

## License

[LICENSE.md](LICENSE.md). Bundles [normalize.css](https://github.com/necolas/normalize.css)
([MIT](https://github.com/necolas/normalize.css/blob/main/LICENSE.md), © Nicolas Gallagher and
Jonathan Neal). Inspired by
[Start Bootstrap - Clean Blog](https://github.com/BlackrockDigital/startbootstrap-clean-blog) and
the Jekyll themes [Olania](https://olania-jekyll.netlify.com/) and
[Curious](https://curious-jekyll.netlify.com/).
