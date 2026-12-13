---
title: Configuration
subtitle: The settings of your site's hugo.yaml that Blogpaper reads
weight: 10
---

Blogpaper reads the settings below from your site configuration, `hugo.yaml`. Every `params` entry marked optional can be left out.

<!--more-->

## Site settings

```yml
theme: Blogpaper # Or the module import of the README's Install section: https://github.com/NormandErwan/Blogpaper#install
title: # Your site title
baseURL: # Hostname (and path) to the root, e.g. https://bep.is/
copyright: # Optional, will be displayed on site's footer, if this line is removed an default copyright will be generated
locale: en # The language code of your site, by default "en"
mainSections: [posts] # Optional, the sections listed on the homepage and the archive page, by default the section with the most pages
menus:
  main: # Optional, the menu to display on top-right of your site, see https://gohugo.io/templates/menu-templates/#site-config-menus
    - name: About
      url: /about
params:
  description: # The description of your site (used on a <meta> tag)
  subtitleLength: 25 # The number of words on the subtitle of a page
  author:
    name: # Your name
  navHome: # Optional, the home link label, by default the site title
  twitterHandle: # Optional, your Twitter / X handle without the @
  datetimeFormat: ":date_long" # Optional, the date format of the pages, e.g. "January 2, 2006" or ":date_medium", see https://gohugo.io/functions/time/format/
  readingTime: true # Optional, set to false to hide the reading time
  toc: true # Optional, set to false to hide the table of contents
  tocMinHeadings: 3 # Optional, the number of headings from which a page shows its table of contents
  prevNextLinks: true # Optional, set to false to hide the previous and next post links
  favicon: # Optional, the favicon path in your static folder, e.g. favicon.svg
enableRobotsTXT: true # Optional, generates a robots.txt file
```

The params that change a feature have their own page:

- `subtitleLength`: [Subtitles]({{< ref "subtitles" >}})
- `readingTime`: [Reading time]({{< ref "reading-time" >}})
- `toc` and `tocMinHeadings`: [Table of contents]({{< ref "table-of-contents" >}})
- `prevNextLinks`: [Previous and next posts]({{< ref "previous-and-next-posts" >}})
- `datetimeFormat`: also used by the [Archive page]({{< ref "archive-page" >}})

## Hugo settings

See [Hugo's configuration](https://gohugo.io/configuration/) for the other settings, such as `pagination.pagerSize`.
See also how to configure [post summaries](https://gohugo.io/content-management/summaries/) on the homepage.

This demo lists only its `posts` section on the homepage: without `mainSections`, Hugo would pick this documentation, its section with the most pages.
