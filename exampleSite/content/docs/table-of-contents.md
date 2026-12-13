---
title: Table of contents
subtitle: A collapsed list of the page's headings, before its content
weight: 60
---

Pages with at least 3 headings show a collapsed table of contents before their content, like the "Table of contents" above. Open it to see this page's headings.

<!--more-->

## Headings listed

It lists the `##` and `###` headings. To change the levels, set Hugo's [`markup.tableOfContents`](https://gohugo.io/configuration/markup/#table-of-contents), e.g. `endLevel: 2` for `##` headings only. Only the headings listed count towards the minimum.

## Hide it or change the minimum

- To hide it on the whole site, or to change the minimum number of headings, add to your site configuration:

    ```yml
    params:
      toc: false
      tocMinHeadings: 5
    ```

- Both params also work in a page's front matter, where they win over the site's, e.g. `tocMinHeadings: 1` shows it from the first heading.

## Change its text or markup

To change the text, see [Translate the theme]({{< ref "translate-the-theme" >}}) (key `toc`). To change the markup, copy `layouts/_partials/toc.html` to your site's `layouts/_partials/`. Its spacing and border come from the `--toc-*` CSS custom properties.
