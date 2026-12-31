---
title: "How widgets and queries work on a dashboard"
nav: "Widgets and queries"
description: "A widget is what you see, a step is the query behind it. Follow one chart from the screen to the dataset, through its XMD, and back."
lang: en
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: /en/technical-terms/how-widgets-and-queries-work/
video: "gIba679YfL0"
start: 319
end: 434
moments:
  - at: 319
    label: "What is behind a chart"
  - at: 334
    label: "Widget and step"
  - at: 374
    label: "The way to the dataset and back"
  - at: 402
    label: "The hidden dashboard XMD"
questions:
  - q: "What is the difference between a widget and a step?"
    a: "The step is the query that gets the data. The widget is the chart, table or filter that shows its result, and several widgets can use one step."
  - q: "You copy dashboard JSON to another dashboard and the conditional formatting is gone. Why?"
    a: "Conditional formatting is stored in the XMD of the dashboard, a separate file, not in the dashboard JSON. Copy that file too, through the REST API."
---
Each chart on a dashboard is two things. The **widget** is the picture. The **step** is the query that feeds it. Today the screens say "query" where they once said "step", but the JSON still uses "steps", so you will meet both words.

This is what happens when a dashboard opens:

1. The step sends its query to the dataset.
2. The dataset returns the rows the user is allowed to see.
3. The dataset's XMD adds labels, number formats and colors.
4. The widget draws the result.

One dashboard can use many datasets, and each dataset brings its own XMD. That is why a label you change on the dataset changes on every dashboard that uses it.

One detail surprises people. Conditional formatting, such as red below a target, is not in the dashboard JSON. It sits in a second file, the dashboard XMD, which you reach through the API and not on screen. Remember it when you copy or move a dashboard by hand.
