---
title: Pages per list page
subtitle: The number of cards on each page of a list
weight: 40
---

Each page of a list shows as many cards as Hugo's `pagination.pagerSize` setting, 10 by default. This demo shows 3 posts per page, and the whole [documentation]({{< ref "/docs" >}}) on one page.

<!--more-->

To change it for the whole site, add to your site configuration:

```yml
pagination:
  pagerSize: 3
```

To change it for one section, add `pagerSize` to the front matter of its `_index.md`, for example `content/docs/_index.md`:

```yml
---
title: Documentation
pagerSize: 20
---
```

It also works in the homepage's `content/_index.md`.
