---
title: "Replace nulls and chart a compare table"
description: "Wrap a compare table formula in coalesce to show 0 instead of a dash, then turn the table into a combo chart with two axes on your dashboard."
lang: en
section: compare-tables
number: 3
slug: replace-nulls-and-chart
nav: "Fix nulls, add a chart"
icon: chart-column-big
permalink: /en/compare-tables/replace-nulls-and-chart/
video: "N9PnO2TVC1o"
start: 311
end: 504
moments:
  - at: 311
    label: "See the formula behind the column"
  - at: 337
    label: "Replace the dash with a zero"
  - at: 387
    label: "Turn the table into a combo chart"
  - at: 423
    label: "Place it on the dashboard"
  - at: 452
    label: "Colors, legend and two axes"
questions:
  - q: "What does coalesce do in SAQL?"
    a: "It returns the first value in its list that is not null. For example, coalesce(sum(Amount), 0) gives 0 when a group has no amount."
  - q: "When is it wrong to replace null with zero?"
    a: "When null means unknown or not possible. A first month with 0% change looks like nothing changed, but there was simply nothing to compare it with."
snippets:
  - title: "Compare table formula with a zero for null"
    lang: text
    code: |
      coalesce((A - B) / B, 0)
---
When you pick a ready-made function, the compare table writes a formula for you. Open the column again and you can read and change it.

The first month shows a dash, which means null. To show a zero, put the whole formula inside `coalesce( ... , 0)`. It returns the first value that is not null. You can add `round` in the same way. Check the brackets if the formula gives an error.

You are not stuck with a table. Go back to charts and choose a **combo chart**, with the amount as columns and the change as a line.

1. Press **Done** to save the query.
2. Drag the query onto the canvas. It becomes a combo chart by itself.
3. Set the background, move the legend to the top and hide its header.
4. In the chart settings, try the **dual axis** option.

Two axes matter here. An amount in millions and a small percentage cannot share one scale, because the line would lie flat at the bottom.
