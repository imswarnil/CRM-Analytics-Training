---
title: "Bind the measure and the sort order of a chart"
description: "A custom query keeps a measure in two columns, function and field. Bind both with row, then bind the sort name as text, so the whole chart changes."
lang: en
section: bindings
number: 27
slug: how-to-bind-measure-and-sort-order
nav: "Measure and sort"
icon: arrow-down-narrow-wide
permalink: /en/bindings/how-to-bind-measure-and-sort-order/
video: "-PB3oVmmQy8"
start: 1183
end: 1499
moments:
  - at: 1183
    label: "The measure is still fixed"
  - at: 1208
    label: "Use row for the measure"
  - at: 1252
    label: "Function and field"
  - at: 1310
    label: "Selection, object, copy"
  - at: 1353
    label: "Bind the sort as text"
  - at: 1469
    label: "Test the full toggle"
questions:
  - q: "Why does row work for measures but not for a filter?"
    a: "The measures property is a list of lists, and row returns exactly that. A filter wants one simple list."
  - q: "After binding the measure, the chart fails for only one choice. Where do you look?"
    a: "Look at the sort. It may still name the measure of the other choice, which is not in the query now."
snippets:
  - title: "A measure needs function and field"
    lang: json
    code: |
      "measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"
  - title: "The sort needs one name"
    lang: js
    code: |
      {{cell(Static_1.selection, 0, "sort_by").asString()}}
links:
  - title: "Measure interactions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Two parts of the chart are still fixed: the measure and the sort.

**Measure.** The custom query stores a measure in two columns, the function and the field. You need both, so choose **row**, then the function column and after it the field column. The order matters, because the query expects the function first. The result is a list of lists, which is what `measures` holds. Choose selection and object, copy, and replace the whole value, brackets included.

**Sort.** Here you replace only a name inside existing quotes, such as `sum_Amount`. One value as text is enough: `cell`, row 0, column `sort_by`, as string. Leave the brackets and quotes as they are.

This shows the main rule of bindings once more. Look at what you replace, and choose the function that returns the same shape.

After saving, one click changes the grouping, the measure and the order. The same pattern can switch between top five and bottom five, or change the columns of a table.
