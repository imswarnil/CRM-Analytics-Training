---
title: "Faceting: how a click filters other charts"
nav: "Click to filter charts"
description: "Select a bar and the map jumps to its state. Learn how faceting links widgets, how to allow several selections, and why some rows have no state."
lang: en
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: /en/dashboards/how-one-click-filters-other-charts/
video: "pBkGxhKw5p4"
start: 1320
end: 1406
moments:
  - at: 1320
    label: "Try both charts in preview"
  - at: 1332
    label: "One click zooms the map"
  - at: 1344
    label: "Only one selection at a time"
  - at: 1379
    label: "Why some deals show no state"
questions:
  - q: "A chart should send its selection to others but not react to them. Is that possible?"
    a: "Yes. Faceting has separate settings for sending selections and for applying filters from other widgets, so you can switch off one and keep the other."
  - q: "You click an opportunity and the map goes empty. Is the dashboard broken?"
    a: "Probably not. The account may have no billing state, or the opportunity may have no account. Look at the row in a table before you change the dashboard."
links:
  - title: "Trailhead: Make Dashboard Widgets Interactive"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Open the preview and click one opportunity. The map zooms to the state of its account. You did not set this up. Widgets with queries on the same dataset filter each other by default, and this is called faceting.

You control it in the settings of each query:

- **Faceting** decides which other queries it listens to: all, some or none.
- **Broadcasting** decides whether its own selections are sent to the others.
- **Selection type** decides whether a user can pick one value or several. The bar chart in the video allows one.

Some clicks give an empty map. That is a data problem. The opportunity has no account, or the account has no billing state.

Decide what to do about such gaps in the recipe, for example by replacing the empty value with "Unknown". Otherwise a user will find it in a meeting and stop trusting the page.

Faceting works inside one dataset. Charts on different datasets need a connection between them.
