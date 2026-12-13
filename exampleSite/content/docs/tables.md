---
title: Tables
subtitle: Markdown tables that fit narrow screens
weight: 120
---

Markdown tables wider than the page scroll horizontally instead of overflowing narrow screens. On a phone, scroll the table below sideways.

<!--more-->

| Page | Setting | Front matter | Default | Where to change the text | Where to change the markup |
|---|---|---|:---:|---|---|
| Reading time | `params.readingTime` | `readingTime` | `true` | i18n key `readingTime` | `layouts/_partials/reading-time.html` |
| Table of contents | `params.toc`, `params.tocMinHeadings` | `toc`, `tocMinHeadings` | `true`, `3` | i18n key `toc` | `layouts/_partials/toc.html` |
| Previous and next posts | `params.prevNextLinks` | `prevNextLinks` | `true` | i18n keys `prevNextPrevious`, `prevNextNext` | `layouts/_partials/prev-next.html` |

To change the cell spacing, override the `--table-cell-padding` CSS custom property (default `0 1rem`), see [Customise the CSS]({{< ref "customise-the-css" >}}). To change the markup, copy `layouts/_markup/render-table.html` to your site's `layouts/_markup/`.
