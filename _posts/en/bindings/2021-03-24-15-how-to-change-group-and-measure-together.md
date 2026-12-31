---
title: "Change group and measure with one toggle"
description: "Write the binding for the groups of a chart, then add a second value to the custom query so that one click changes the measure from count to sum as well."
lang: en
section: bindings
number: 15
slug: how-to-change-group-and-measure-together
nav: "Bind group and measure"
icon: chart-column
permalink: /en/bindings/how-to-change-group-and-measure-together/
video: "gGfPFYeHgh8"
start: 563
end: 819
moments:
  - at: 563
    label: "Write the group binding"
  - at: 634
    label: "Close the brackets and test"
  - at: 672
    label: "More than one value per choice"
  - at: 698
    label: "A measure as a value"
  - at: 754
    label: "Bind the measure"
questions:
  - q: "How can one toggle change the grouping and the measure together?"
    a: "Give each choice in the custom query two values, one with the field and one with the measure. Bind groups to the first and measures to the second."
  - q: "How do you write a count of rows in a compact measure?"
    a: "As the pair count and star. A sum is the pair sum and the API name of the field."
snippets:
  - title: "Each choice carries a field and a measure"
    lang: json
    code: |
      "values": [
        { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
        { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
      ]
  - title: "The chart query with both bindings"
    lang: json
    code: |
      "query": {
        "measures": [
          "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
        ],
        "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
      }
links:
  - title: "Measure interactions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
The toggle is ready and the column map is cleared. Now connect them.

**The grouping.** In the chart query, replace the content of `groups` with a binding that takes the value column of the custom query. `column` with `asObject` returns a list, so it replaces the square brackets too.

**The measure.** One choice can carry more than one value. Add a second key to each choice in the JSON, for example `measure`, and store the pair of function and field in it. Then bind `measures` to that key. Now "Type" shows a count of rows and "Industry" shows the sum of amount.

Test after the first binding, before you write the second. If you add both at once and the chart fails, you do not know which one is wrong.

Inside the JSON, every double quote in a binding needs a backslash before it. This is the mistake you will make most often. Copy a binding that works and change the names.
