---
title: "columnMap: why a dynamic chart breaks"
description: "A chart remembers its fields in columnMap. Clear it in the widget and in the query before you bind the grouping, or the chart looks for the old fields."
lang: en
section: bindings
number: 14
slug: why-a-dynamic-chart-breaks
nav: "Clear the column map"
icon: table-2
permalink: /en/bindings/why-a-dynamic-chart-breaks/
video: "gGfPFYeHgh8"
start: 372
end: 563
moments:
  - at: 372
    label: "Which query needs the change"
  - at: 422
    label: "Column map in the query"
  - at: 460
    label: "Find the widget that uses the query"
  - at: 496
    label: "Column map in the widget"
  - at: 508
    label: "Why it is in two places"
questions:
  - q: "What is columnMap in the dashboard JSON?"
    a: "It tells a chart which field goes to which part, such as the bars, the axis or the trellis. The designer writes it for you when you build the chart."
  - q: "Can you put a binding in columnMap?"
    a: "No, binding is not supported there. Remove the map, so that the chart works out its columns from the new query result."
snippets:
  - title: "In the video: no map"
    lang: json
    code: |
      "chart_1": {
        "type": "chart",
        "parameters": {
          "step": "My_Step_1",
          "columnMap": null
        }
      }
  - title: "In the Salesforce guide: an empty columns list"
    lang: json
    code: |
      "chart_1": {
        "type": "chart",
        "parameters": {
          "step": "My_Step_1",
          "columns": []
        }
      }
links:
  - title: "Group interactions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
A chart keeps a small map of its fields: this one on the axis, that one as the bar. It is called `columnMap`. If a binding changes the grouping, the map still names the old field, and the chart does not work.

You cannot bind the map, so you clear it, only for the chart that will change:

1. Open the JSON and find your query under steps.
2. Scroll to its `columnMap`, collapse it, delete the content and type `null`.
3. Search for the ID of the query to find the widget that uses it.
4. Do the same there.

The widget is the place that counts. The query has a copy because the designer uses it when someone drags the query onto the page again. Clear both and the problem cannot come back.

The Salesforce guide shows a second way for the widget: replace `columnMap` with an empty `columns` list. In both cases the chart maps the fields again by itself.
