---
title: "Replace a binding with two dashboard pages"
description: "Get the same effect as a dynamic grouping without JSON: two pages, a text that looks selected and a link to the other page. Even the chart type can change."
lang: en
section: bindings
number: 16
slug: when-to-use-pages-instead
nav: "Use pages instead"
icon: files
permalink: /en/bindings/when-to-use-pages-instead/
video: "gGfPFYeHgh8"
start: 846
end: 1084
moments:
  - at: 846
    label: "Why pages can be easier"
  - at: 880
    label: "Build the first page"
  - at: 940
    label: "Add the first chart"
  - at: 975
    label: "Build the second page"
  - at: 1033
    label: "Link the pages and test"
  - at: 1058
    label: "Pages or binding?"
questions:
  - q: "Name one thing that pages can do and a group binding does not do for you."
    a: "Each page can have its own chart type and layout. With the binding you change the fields of one chart."
  - q: "When is a binding still better than pages?"
    a: "When there are many combinations of grouping and measure. You would have to build and maintain a page for each one."
---
Two pages can look like a toggle, and nobody has to edit JSON.

1. On the first page, add a text "Type" with a gray background, so it looks selected.
2. Next to it, add a link widget with the text "Industry".
3. Add a chart grouped by account type.
4. Create the second page the other way round: "Industry" is the text, "Type" is the link, and the chart is grouped by industry.
5. Link each link widget to the other page.

When people click, the page changes and it feels like a switch. Because each page has its own chart, one can be a donut and the other a bar chart.

The price is double work. If you change a color or a title, change it on both pages.

For two or three views, use pages. For many combinations of grouping and measure, the binding is easier to maintain, even if it takes longer to build.
