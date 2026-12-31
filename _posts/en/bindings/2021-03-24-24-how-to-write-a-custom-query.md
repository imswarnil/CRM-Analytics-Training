---
title: "Custom query for a toggle"
description: "Build a custom query whose choices carry a field, a measure and a sort name. The editor reads them from the dataset, so you do not type API names."
lang: en
section: bindings
number: 24
slug: how-to-write-a-custom-query
nav: "Custom query columns"
icon: list-checks
permalink: /en/bindings/how-to-write-a-custom-query/
video: "-PB3oVmmQy8"
start: 264
end: 666
moments:
  - at: 264
    label: "Add a toggle and a chart"
  - at: 319
    label: "Build the chart to control"
  - at: 370
    label: "Create the custom query"
  - at: 441
    label: "A column for the grouping"
  - at: 495
    label: "A column for the measure"
  - at: 535
    label: "A column for the sort"
  - at: 608
    label: "Make the selection required"
questions:
  - q: "What is a custom query in CRM Analytics?"
    a: "It is a query with rows you define yourself, not from a dataset. It usually feeds a toggle or list, and its values go to other queries through bindings. It was called a static step before."
  - q: "Why does the custom query need a column for the sort?"
    a: "The sort uses the name of the measure, such as sum_Amount. When the measure changes, the old name is no longer in the query and the sort must change too."
snippets:
  - title: "What each choice should carry"
    lang: text
    code: |
      display            group_by       measure        sort_by
      Opportunity view   Name           sum of Amount  sum_Amount
      Account view       Account.Name   count of rows  count
---
The advanced editor saves a lot of typing. This example has two choices, "Opportunity view" and "Account view", and each one changes the grouping, the measure and the sort of a chart.

1. Add a toggle and a chart. Build the chart first: sum of amount by opportunity name, sorted from high to low.
2. Click the toggle and go back to the dataset list. At the bottom, choose **Create Custom Query**.
3. Type the two labels in the display column.
4. Add a column of type dimension, call it `group_by` and pick the fields from the dataset.
5. Add a column of type measure: sum of amount for the first choice, count of rows for the second.
6. Add a text column `sort_by` with `sum_Amount` and `count`.
7. Set the query to single selection, required.

Steps 4 and 5 are the big gain. The editor takes the API names from the dataset, so they cannot be misspelled. The sort column is plain text, so check that one yourself.
