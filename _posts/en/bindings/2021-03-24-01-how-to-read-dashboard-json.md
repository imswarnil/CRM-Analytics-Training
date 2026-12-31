---
title: "Dashboard JSON: how to read it"
description: "Open the JSON behind a CRM Analytics dashboard and find its widgets, queries, global filters and connected data sources, the places where bindings go."
lang: en
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: "Dashboard JSON"
icon: braces
permalink: /en/bindings/how-to-read-dashboard-json/
video: "vVw8j_tw7KQ"
start: 14
end: 371
moments:
  - at: 14
    label: "Open the JSON of a dashboard"
  - at: 77
    label: "What happens when a dashboard loads"
  - at: 126
    label: "Queries that go to the live source"
  - at: 230
    label: "A tour of a real dashboard file"
  - at: 283
    label: "Steps and widgets"
  - at: 333
    label: "How a widget names its query"
questions:
  - q: "Where do you look in the dashboard JSON when a chart shows the wrong data?"
    a: "Find the widget first and read its step property. Then find that name under steps, which holds the query, its filters and its type."
  - q: "What is the difference between a step and a widget?"
    a: "A step is the query that gets the data. A widget is what the user sees, such as a chart or a table, and it points to one step."
  - q: "How do you recognise a global filter in the dashboard JSON?"
    a: "It is in the filters section at the level of the state node, not inside the query of one step."
snippets:
  - title: "The parts of a dashboard file"
    lang: json
    code: |
      {
        "label": "Sales overview",
        "state": {
          "dataSourceLinks": [],
          "filters": [],
          "steps": {
            "Amount_by_Stage_1": { "type": "aggregateflex" }
          },
          "widgets": {
            "chart_1": {
              "type": "chart",
              "parameters": { "step": "Amount_by_Stage_1" }
            }
          }
        },
        "datasets": []
      }
links:
  - title: "Dashboard JSON Developer Guide"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Every dashboard is stored as a JSON file. In edit mode, press Ctrl+E, or Cmd+E on a Mac, to open it. You need edit access to the dashboard.

These parts matter for bindings:

- **steps**: the queries. The screen now says "query", but the file still says "step".
- **widgets**: charts, tables, toggles and text, each with its own settings.
- **filters**: the global filters of the dashboard.
- **dataSourceLinks**: the connections between datasets.
- **datasets**: the name and ID of every dataset in use.

A widget does not hold data. Its step property gives the name of a query, and that name leads you to the right place under steps. Most changes start with this small search.

Labels, number formats and colors can also come from the XMD of the dataset, so do not expect to find everything in this file.

Save the dashboard before you change its JSON. One missing comma is enough to break it.
