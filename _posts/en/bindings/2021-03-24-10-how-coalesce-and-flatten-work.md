---
title: "coalesce and flatten in bindings"
description: "Use coalesce to fall back on a query result when nothing is selected, and flatten to turn the list of lists from row into a simple list for a filter."
lang: en
section: bindings
number: 10
slug: how-coalesce-and-flatten-work
nav: "coalesce and flatten"
icon: combine
permalink: /en/bindings/how-coalesce-and-flatten-work/
video: "cTMxqvR6Txc"
start: 1033
end: 1173
moments:
  - at: 1033
    label: "coalesce with a result as fallback"
  - at: 1077
    label: "How the empty part is replaced"
  - at: 1096
    label: "flatten and row together"
  - at: 1133
    label: "The same result with column"
questions:
  - q: "Can coalesce use the result of a query as its default?"
    a: "Yes. Put the selection first and a value from .result second. The dashboard then shows a sensible record before anybody clicks."
  - q: "What happens if you use flatten on a simple list?"
    a: "You get an error. The function accepts only a list of lists."
snippets:
  - title: "The selection, or else the first row of the result"
    lang: js
    code: |
      {{coalesce(
        cell(Accounts_1.selection, 0, "AccountId"),
        cell(Accounts_1.result, 0, "AccountId")
      ).asString()}}
  - title: "Remove one level of brackets"
    lang: js
    code: |
      flatten([["001A"], ["001B"]])
      // ["001A", "001B"]
links:
  - title: "Data manipulation functions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Two helper functions repair values before they reach the query.

**coalesce** returns the first value that is not empty. Its second value does not have to be fixed text. In the example it comes from the same query, but from `.result` instead of `.selection`. Before a click, the chart shows the third row of the table. After a click, it shows the row the user chose. You could use the same idea to show the largest account when the page opens.

**flatten** removes one level of brackets. `row` returns a list of lists, which a filter does not accept. After `flatten` it is a simple list and the filter works.

For one field, `column` gives that simple list directly and is easier to read. Keep `flatten` for the case where you really need values from several rows and columns in one list.

The order matters: choose the data, repair it, then format it with `asObject` or `asString`.
