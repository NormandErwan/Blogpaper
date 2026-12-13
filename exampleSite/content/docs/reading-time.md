---
title: Reading time
subtitle: How long a page takes to read, next to its date
weight: 50
---

Pages with a date show their reading time next to it, e.g. "1 minute read". See it on top of the [Style Guide]({{< ref "/posts/style-guide" >}}) and on the cards of the [homepage]({{< ref "/" >}}).

<!--more-->

- To hide it on the whole site, add to your site configuration:

    ```yml
    params:
      readingTime: false
    ```

- To hide it on one page, add `readingTime: false` to its front matter, as the [About page]({{< ref "/about" >}}) does. A page's `readingTime: true` shows it even when the site hides it.

To change the text, see [Translate the theme]({{< ref "translate-the-theme" >}}) (key `readingTime`). To change the markup, copy `layouts/_partials/reading-time.html` to your site's `layouts/_partials/`.
