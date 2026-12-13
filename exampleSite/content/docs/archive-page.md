---
title: Archive page
subtitle: Every post of the site, grouped by year
weight: 80
---

An archive page lists every post of your main sections (the `mainSections` setting, see [Configuration]({{< ref "configuration" >}})), grouped by year, newest first, each with its date and title. See this demo's [Archives]({{< ref "/archives" >}}).

<!--more-->

To add one, create a content file, for example `content/archives.md`:

```yml
---
title: Archives
layout: archives
---
```

The file's content, if any, shows above the list. Link it from your menu:

```yml
menus:
  main:
    - name: Archives
      url: /archives
```

The dates follow the `datetimeFormat` param. To change the markup, copy `layouts/archives.html` to your site's `layouts/`. Its spacing comes from the `--archives__*` CSS custom properties.
