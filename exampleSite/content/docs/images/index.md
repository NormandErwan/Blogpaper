---
title: Images
subtitle: Responsive images from Markdown and the figure shortcode
weight: 90
---

Markdown images (`![alt](image.jpg)`) next to an `index.md` page (a page bundle) or in your `assets` folder are served as responsive AVIF images with a WebP fallback, loaded lazily. SVG, GIF and remote images are served as is.

<!--more-->

## Markdown images

This image is `![Red rock cliffs lit by the setting sun above a rocky slope](cliffs.jpg)`, next to this page's `index.md`. Photo by [Philippe Wuyts](https://unsplash.com/photos/_h7aBovKia4).

![Red rock cliffs lit by the setting sun above a rocky slope](cliffs.jpg)

To override an attribute, e.g. to load an image eagerly, use Hugo's [Markdown attributes](https://gohugo.io/content-management/markdown-attributes/):

```md
![alt](image.jpg)
{loading="eager"}
```

Markdown attributes need this in your site configuration:

```yml
markup:
  goldmark:
    parser:
      wrapStandAloneImageWithinParagraph: false
      attribute:
        block: true
```

## The figure shortcode

The `figure` shortcode serves its images the same way. Its `width`, `height` and `loading` parameters override the theme's values. It adds a caption, and the classes `wide-width` and `full-width` make the image wider than the text: see the [Style Guide]({{< ref "/posts/style-guide" >}}).

{{< figure src="cliffs.jpg" caption="The same image with the figure shortcode and a caption. [Philippe Wuyts](https://unsplash.com/photos/_h7aBovKia4)." >}}

## Publish only the images in use

Hugo publishes every page resource by default, including the original banner images the theme does not use. To publish only the images in use, add to your site configuration, as this demo does:

```yml
cascade:
  - build:
      publishResources: false
```

The `figure` shortcode and Markdown images are still published. A `layouts/_markup/render-image.html` of your own must publish its images itself.
