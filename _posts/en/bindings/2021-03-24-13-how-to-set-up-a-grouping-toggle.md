---
title: "Dynamic grouping: set up the toggle"
description: "Prepare a chart that changes its grouping: create a chart query and a custom query with field API names, add a toggle and make the selection required."
lang: en
section: bindings
number: 13
slug: how-to-set-up-a-grouping-toggle
nav: "Toggle for grouping"
icon: toggle-left
permalink: /en/bindings/how-to-set-up-a-grouping-toggle/
video: "gGfPFYeHgh8"
start: 63
end: 372
moments:
  - at: 63
    label: "What we want to build"
  - at: 126
    label: "Create the chart query"
  - at: 204
    label: "Create the custom query"
  - at: 230
    label: "Use the API names of the fields"
  - at: 287
    label: "Look at both queries in the JSON"
  - at: 331
    label: "Make the selection required"
questions:
  - q: "Why must the values of a dynamic grouping be API names?"
    a: "The value replaces the field in the query, and the query knows only API names. The label is just for the toggle that users see."
  - q: "Why should the toggle for a grouping be single selection (required)?"
    a: "A chart that uses the binding needs a grouping at all times. If the user could clear the toggle, the binding would return nothing and the chart would fail."
snippets:
  - title: "The custom query behind the toggle"
    lang: json
    code: |
      "Group_By_1": {
        "type": "staticflex",
        "label": "Group By",
        "selectMode": "singlerequired",
        "values": [
          { "display": "Type", "value": "AccountId.Type" },
          { "display": "Industry", "value": "AccountId.Industry" }
        ],
        "start": { "display": ["Type"] }
      }
links:
  - title: "Bind a custom query with other queries"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
The goal is one chart and one toggle. Choose "Type" and the bars show account types. Choose "Industry" and the same chart shows industries.

1. Create a query on a dataset that has both fields. Group it by account type and give it a clear name, because the binding will use its ID.
2. Create a custom query for the choices. The display is what users read. The value is the API name of the field, for example `AccountId.Type`.
3. Put a toggle on the dashboard and connect it to the custom query.
4. Set the selection type of that query to single selection, required.
5. Save the dashboard before you touch the JSON.

The value must match the API name exactly, with the same capitals. A small spelling mistake here looks like a broken binding later.

Note the ID of each query. The designer often adds a number to the name you type, such as `_1`.
