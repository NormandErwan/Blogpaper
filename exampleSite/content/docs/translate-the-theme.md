---
title: Translate the theme
subtitle: The theme's interface in your site's language
weight: 140
---

The theme's interface strings come from its `i18n/` folder, in English (`en`) and French (`fr`). Hugo translates dates.

<!--more-->

For a site in another language than English, set its `locale` in your `hugo.yaml`, e.g. `locale: fr`. The theme then uses its `i18n/fr.yaml`.

- To change a string, or to add a language the theme does not ship, create `i18n/<language>.yaml` in your site, e.g. `i18n/de.yaml`, with the keys of the theme's [`i18n/en.yaml`](https://github.com/NormandErwan/Blogpaper/blob/main/i18n/en.yaml):

    ```yml
    skipToContent: Zum Inhalt springen
    siteNavigation: Seitennavigation
    ```

- A key your file lacks falls back to the theme's file for that language, then to English.

See [Hugo's translation function](https://gohugo.io/functions/lang/translate/).
