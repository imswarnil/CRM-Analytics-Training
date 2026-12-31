---
title: Gradient colors on a bar chart with conditional formatting
nav: Gradient bar colors
description: Build an amount by industry chart, match it to a dark dashboard, remove the legend and color the bars from light to strong with a gradient.
lang: en
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/en/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: Amount by industry
- at: 592
  label: Add the chart and its query
- at: 626
  label: Dark theme and no legend
- at: 646
  label: Color the bars with a gradient
questions:
- q: When do you use a gradient and when do you use bins?
  a: A gradient shows more or less of a value without judging it. Bins are for fixed limits, such as below target and on target.
- q: How do you add a chart without creating the query first?
  a: Drag a chart widget to the canvas and click the chart button in its middle. You build the query there, and it is connected to the widget.
---
A gradient colors each bar by its value. The higher the amount, the stronger the color. You do not set any limits.

1. Drag a chart widget to the canvas and click the chart button in its middle.
2. Group by industry and take the sum of amount. Sort the bars, then choose Done.
3. Give the widget a title, such as "Amount by Industry".
4. Choose a dark theme and a dark background, so the chart fits a dark dashboard.
5. Hide the legend. The title already says what the bars show.
6. Open **Conditional Formatting**, apply it to the sum of amount and choose gradient, not bins.
7. Save and check it in preview.

A gradient only says more or less. It does not say good or bad. If there is a target, use bins with labels.
