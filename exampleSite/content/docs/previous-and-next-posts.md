---
title: Previous and next posts
subtitle: Links at the end of each post to the older and newer ones
weight: 70
---

Posts of your main sections (the `mainSections` setting, see [Configuration]({{< ref "configuration" >}})) end with links to the previous (older) and next (newer) post of their section. See them at the end of the [Style Guide]({{< ref "/posts/style-guide" >}}).

<!--more-->

The order is Hugo's default: weight, then date.

- To hide them on the whole site, add to your site configuration:

    ```yml
    params:
      prevNextLinks: false
    ```

- To hide them on one post, add `prevNextLinks: false` to its front matter. A post's `prevNextLinks: true` shows them even when the site hides them.

To change the labels, see [Translate the theme]({{< ref "translate-the-theme" >}}) (keys `prevNextPrevious`, `prevNextNext` and `prevNextLinks`). To change the markup, copy `layouts/_partials/prev-next.html` to your site's `layouts/_partials/`. Its spacing comes from the `--prev-next-*` CSS custom properties.
