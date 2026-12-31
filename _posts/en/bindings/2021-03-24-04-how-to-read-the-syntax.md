---
title: "Binding syntax: how to read it"
description: "Read a CRM Analytics binding from the inside out: the source query, selection or result, the row, the column, the default value and the output format."
lang: en
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: "Read a binding"
icon: scan-eye
permalink: /en/bindings/how-to-read-the-syntax/
video: "vVw8j_tw7KQ"
start: 990
end: 1258
moments:
  - at: 990
    label: "Trace the value and its format"
  - at: 1039
    label: "Two curly brackets mark a binding"
  - at: 1059
    label: "cell, column or row"
  - at: 1128
    label: "Selection or result"
  - at: 1194
    label: "A default for empty selections"
  - at: 1218
    label: "Or make the selection required"
questions:
  - q: "What is the difference between a selection binding and a result binding?"
    a: "A selection binding uses what the user clicked in a query. A result binding uses the rows the query returned, so it needs no click."
  - q: "What does the 0 mean in cell(Stage_1.selection, 0, \"StageName\")?"
    a: "It is the row index, and counting starts at zero. It takes the first selected row."
  - q: "How do you stop a binding from failing when nothing is selected?"
    a: "Give it a default with coalesce, or set the source query to single selection (required) so that there is always a value."
snippets:
  - title: "One value, with a default"
    lang: js
    code: |
      {{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}
  - title: "The same place, selection or result"
    lang: text
    code: |
      Stage_1.selection   what the user clicked
      Stage_1.result      every row the query returned
links:
  - title: "Interaction syntax"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
A binding stands between two pairs of curly brackets. It looks hard until you read it from the inside out.

1. **Which query?** The first name is the ID of the source query, not its label.
2. **Selection or result?** With `.selection` it waits for a click. With `.result` it takes what the query returns, even when that query is on no widget.
3. **How much?** `cell` gives one value, `column` gives the values of a field, `row` gives whole rows.
4. **Which one?** The number is the row, counted from zero. Then comes the field name.
5. **What if it is empty?** `coalesce` gives a value to use instead.
6. **In what form?** The last part, such as `asString()`, shapes the output for the place where it lands.

Most mistakes are in points 1 and 6: a label used as an ID, or the wrong form.

To avoid empty values without extra code, make the source query a required single selection.
