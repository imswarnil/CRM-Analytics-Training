---
title: "Why a binding shows no results when nothing is selected"
description: "With asString an empty selection becomes the word null and the chart is empty. With asObject the filter is skipped. Check it yourself in Show Details."
lang: en
section: bindings
number: 7
slug: why-nothing-selected-shows-no-results
nav: "Nothing selected"
icon: circle-dot
permalink: /en/bindings/why-nothing-selected-shows-no-results/
video: "cTMxqvR6Txc"
start: 320
end: 608
moments:
  - at: 320
    label: "Find the bindings on a dashboard"
  - at: 362
    label: "Show Details on a widget"
  - at: 443
    label: "cell with asString and no selection"
  - at: 501
    label: "cell with asObject and no selection"
  - at: 552
    label: "Two rows selected, one value used"
questions:
  - q: "How do you debug a binding without opening the JSON?"
    a: "Open the menu of the widget and choose Show Details. You see the original query with the binding and the query after the values were filled in."
  - q: "Two bars are selected but the chart shows only one of them. Why?"
    a: "The binding uses cell, which returns a single value. Use column to pass every selected value."
  - q: "Which selected row does index 0 give you?"
    a: "The first one in the order of the query, not the one the user clicked first."
snippets:
  - title: "A filter that is skipped when nothing is selected"
    lang: json
    code: |
      "filters": [
        [
          "OpportunityId",
          "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
          "in"
        ]
      ]
---
Two bindings look almost the same, but behave differently before the first click.

With `cell(...).asString()` and no selection, the query searches for a record whose ID is the word "null". There is none, so the widget says that it found no results.

With `cell(...).asObject()` the filter receives a real empty value. The filter is not applied and all rows stay visible. For most dashboards this is what you want.

You do not have to guess. Open the menu of the widget, choose **Show Details** and then the longer view. It shows two versions of the query:

- the original one, with your binding in it
- the final one, with the values filled in

Compare them after each click.

If two rows are selected, index 0 returns only one. It follows the sort order of the query, so the order of your clicks makes no difference.

Test every binding three times: with no selection, with one, and with two.
