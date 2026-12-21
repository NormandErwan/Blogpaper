# Blogpaper

> A graphical newspaper like blog theme for Hugo.

See the [live demo](https://normanderwan.github.io/Blogpaper/):
[![Example of a homepage](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/screenshot.jpg)](https://normanderwan.github.io/Blogpaper/)

See the [style guide](https://normanderwan.github.io/Blogpaper/posts/style-guide/):
[![Example of a post page](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/post-page.jpg)](https://normanderwan.github.io/Blogpaper/posts/style-guide/)

## Install

To start a new site, create it from the [Blogpaper starter](https://github.com/NormandErwan/blogpaper-starter)
template: it imports the theme as a Hugo module and publishes the site on GitHub Pages. To add the theme to an
existing site:

1. Install [Hugo](https://gohugo.io/installation/) 0.162.0 or later (any edition) and [Dart Sass](https://sass-lang.com/install/).
2. If you're using Hugo for the first time, follow the
[Hugo's quick start tutorial](https://gohugo.io/getting-started/quick-start/) first.
3. Add the theme to your site, with either method:
    - As a [Hugo module](https://gohugo.io/hugo-modules/use-modules/), which needs [Go](https://go.dev/doc/install) and
      Git. From your site folder, execute:

        ```bash
        hugo mod init github.com/<your-user>/<your-site>
        ```

        Then add to your `hugo.yaml`:

        ```yml
        module:
          imports:
            - path: github.com/NormandErwan/Blogpaper/v2
        ```

    - As a git submodule. From your site folder, execute:

        ```bash
        git submodule add https://github.com/NormandErwan/Blogpaper themes/Blogpaper
        ```

        Then add to your `hugo.yaml`:

        ```yml
        theme: Blogpaper
        ```

4. Generate your site!

    ```bash
    hugo server -D
    ```

You should now a have a working site, but with a flat grey background instead of banner images on top your pages. See
the next section to configure your site and add banner images on your pages.

|                           After install homepage                           |                           After install post page                            |
|:--------------------------------------------------------------------------:|:----------------------------------------------------------------------------:|
| ![Example of a homepage after install](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/after-install-homepage.png) | ![Example of a post page after install](https://raw.githubusercontent.com/NormandErwan/Blogpaper/main/images/after-install-post-page.png) |

## Documentation

The [documentation](https://normanderwan.github.io/Blogpaper/docs/) describes each feature on the demo site, and shows it in use:

- [Configuration](https://normanderwan.github.io/Blogpaper/docs/configuration/): the settings of your `hugo.yaml`
- [Banners](https://normanderwan.github.io/Blogpaper/docs/banners/): the image on top of each page and card, its caption and height
- [Subtitles](https://normanderwan.github.io/Blogpaper/docs/subtitles/): the line below each page title
- [Pages per list page](https://normanderwan.github.io/Blogpaper/docs/pages-per-list-page/): the number of cards on each list page
- [Reading time](https://normanderwan.github.io/Blogpaper/docs/reading-time/)
- [Table of contents](https://normanderwan.github.io/Blogpaper/docs/table-of-contents/)
- [Previous and next posts](https://normanderwan.github.io/Blogpaper/docs/previous-and-next-posts/)
- [Archive page](https://normanderwan.github.io/Blogpaper/docs/archive-page/)
- [Images](https://normanderwan.github.io/Blogpaper/docs/images/): responsive Markdown images, the `figure` shortcode, publishing only the images in use
- [Alerts](https://normanderwan.github.io/Blogpaper/docs/alerts/)
- [Heading anchors](https://normanderwan.github.io/Blogpaper/docs/heading-anchors/)
- [Tables](https://normanderwan.github.io/Blogpaper/docs/tables/)
- [Syntax highlighting](https://normanderwan.github.io/Blogpaper/docs/syntax-highlighting/)
- [Translate the theme](https://normanderwan.github.io/Blogpaper/docs/translate-the-theme/)
- [Customise the CSS](https://normanderwan.github.io/Blogpaper/docs/customise-the-css/): your own styles and the theme's CSS custom properties

## Troubleshooting / FAQ

- I can't generate the site.
  - Problem: I have the error: `Error: error building site: SASS: failed to transform "blogpaper.scss"`.
  - Solution: Install [Dart Sass](https://sass-lang.com/install/) and make sure it's on your `PATH`. This theme requires Dart Sass, not the deprecated LibSass.

## Contribute

For any question or comment, please [open a new issue](https://github.com/NormandErwan/Blogpaper/issues/new).
I'm not a web designer so I'm open to any design suggestions! :-)

If you'd like to contribute, please [fork the repository](https://github.com/NormandErwan/Blogpaper/fork) and use a
feature branch. Pull requests are warmly welcome!

To refresh the images in `images/` after a visual change:

1. Install [Node.js](https://nodejs.org/), Hugo and Dart Sass.
2. Install the theme's fonts if your system lacks them: Georgia, and Segoe UI or Roboto.
3. From the repository root, execute:

    ```bash
    npm ci --prefix scripts/screenshots
    npm exec --prefix scripts/screenshots -- playwright install chromium
    node scripts/screenshots/capture.mjs
    ```

## Upgrade

- Hugo module:
    1. If your `hugo.yaml` imports `github.com/NormandErwan/Blogpaper`, change that path to
       `github.com/NormandErwan/Blogpaper/v2`: the old path stays on version 1.
    2. From your site folder, execute:

        ```bash
        hugo mod get -u github.com/NormandErwan/Blogpaper/v2
        ```

- Git submodule, from your site folder, execute:

    ```bash
    git submodule update --remote themes/Blogpaper
    ```

## Build the example site

Clone this repository, then execute:

```bash
cd exampleSite
hugo server --themesDir ../..
```

Content is adapted from Hugo's former example site, <https://github.com/gohugoio/hugoBasicExample>.
Images are credited on the page where they are used.

## License

See the [LICENSE.md](LICENSE.md) file for details.

Blogpaper uses the following third-party resources:

- [normalize.css](https://github.com/necolas/normalize.css): The MIT License (MIT).
[Copyright © Nicolas Gallagher and Jonathan Neal.](https://github.com/necolas/normalize.css/blob/main/LICENSE.md).

This theme is inspired by [Start Bootstrap - Clean Blog](https://github.com/BlackrockDigital/startbootstrap-clean-blog),
Jekyll's [Olania](https://olania-jekyll.netlify.com/) and Jekyll's [Curious](https://curious-jekyll.netlify.com/).
