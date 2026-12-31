---
title: Bind the value and label of a reference line
description: Use a result binding for the value of a reference line and a selection binding with a default text for its label, then join both and round the number.
lang: en
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: Bind value and label
icon: ruler
permalink: "/en/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: Find the reference line in the JSON
- at: 1403
  label: Get the example syntax
- at: 1489
  label: Bind the value
- at: 1562
  label: Check the ID and the field name
- at: 1611
  label: Label from the selected industry
- at: 1675
  label: Text when nothing is selected
- at: 1727
  label: Two bindings in one label
- at: 1802
  label: Round the number
questions:
- q: Can one text property contain two bindings?
  a: Yes. Write normal text and put each binding in its own double curly brackets. The final text joins them.
- q: Where do you round a number that a binding shows in a text?
  a: In the source query, for example with round in SAQL. The binding passes the value as it is.
snippets:
- title: A reference line that follows the dashboard
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Round in the hidden query
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Set the reference line and label
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
The line has a value and a label, and both can be bound.

**Find the line.** Search the JSON for the text of your reference line. If you added the line in the chart widget, it appears once, under the widget. If you added it while building the query, it appears in the query as well. The one under the widget is what users see.

**Value.** Take `avg_Amount` from the hidden query with `.result`. Now the line moves when someone selects a state.

**Label.** Take the industry from the chart that people click, with `.selection`. When nothing is selected, `coalesce` writes "All industries".

**Both together.** The label is plain text, so it can hold two bindings with a word between them: the industry, "average", and the amount.

If the number has many decimals, round it in the hidden query. No other widget uses that query, so the change is safe.

Two names cause most errors here. The query ID often ends in `_1`, which you did not type. And the measure is `avg_Amount`, not the label that you see in the chart.

If the label is missing after your change, the chart may have no room for it. Make the widget bigger before you search for a mistake.
