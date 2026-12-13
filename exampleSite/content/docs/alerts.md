---
title: Alerts
subtitle: GitHub-style callouts, in five colours
weight: 100
---

GitHub-style alerts render as coloured callouts. The five types are `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`.

<!--more-->

Write an alert as a quote whose first line is its type:

```md
> [!NOTE]
> Useful information that users should know, even when skimming content.
```

> [!NOTE]
> Useful information that users should know, even when skimming content.

> [!TIP]
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
> Key information users need to know to achieve their goal.

> [!WARNING]
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
> Advises about risks or negative outcomes of certain actions.

To set your own title, write it after the type: `> [!TIP] My own title`.

> [!TIP] My own title
> The text after the alert type replaces the default title.

To change a colour, override `--alert--<type>-color`, e.g. `--alert--note-color`, see [Customise the CSS]({{< ref "customise-the-css" >}}). To change the default titles, see [Translate the theme]({{< ref "translate-the-theme" >}}) (keys `alertNote`, `alertTip`, `alertImportant`, `alertWarning` and `alertCaution`).
