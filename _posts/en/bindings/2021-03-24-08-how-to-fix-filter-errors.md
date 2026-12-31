---
title: "Fix binding filter errors: column, row, asObject, asString"
description: "A compact filter wants one simple list. See why column with asObject works, why row gives an error and why asString quietly returns no results."
lang: en
section: bindings
number: 8
slug: how-to-fix-filter-errors
nav: "Column and row errors"
icon: triangle-alert
permalink: /en/bindings/how-to-fix-filter-errors/
video: "cTMxqvR6Txc"
start: 608
end: 839
moments:
  - at: 608
    label: "column with asObject works"
  - at: 634
    label: "What the filter expects"
  - at: 663
    label: "row with asObject gives an error"
  - at: 707
    label: "column with asString finds nothing"
  - at: 796
    label: "row with asString finds nothing"
questions:
  - q: "Which binding do you use for a filter with several selected values in a compact query?"
    a: "Use column with asObject. It returns a simple list, which is what the in operator expects."
  - q: "A binding gives no error, but the chart is always empty. What can be wrong?"
    a: "The list was probably turned into text with asString. The filter then searches for that text, with brackets and quotes, and finds nothing."
  - q: "What are the two kinds of binding errors?"
    a: "Validation errors come from wrong syntax, such as quotes that are not escaped. Execution errors come up while it runs, when a column is missing or the data has the wrong shape."
snippets:
  - title: "Good and bad for a compact filter"
    lang: js
    code: |
      // works: one list
      column(Table_1.selection, ["OpportunityId"]).asObject()

      // error: a list inside a list
      row(Table_1.selection, [], ["OpportunityId"]).asObject()

      // no error, but no rows: the list became text
      column(Table_1.selection, ["OpportunityId"]).asString()
links:
  - title: "Interaction errors"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
The filter of a compact query takes one list of values. The practice dashboard tries four combinations on it.

- **column + asObject** works. Three selected rows give a list with three IDs.
- **row + asObject** gives an error as soon as you click. The result is a list inside a list, one bracket too many.
- **column + asString** gives no error and no rows. The list becomes a single piece of text, brackets and quotes included, and no record has that ID.
- **row + asString** ends the same way.

The silent cases cost the most time, because the dashboard looks healthy. When a chart is empty, open Show Details and look at the value in the final query. If you see backslashes before the quotes, a list was turned into text.

The rule for compact filters is short: `column` for the values, `asObject` for the form.
