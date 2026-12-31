---
title: "Show previous stage and amount change"
description: "Build three computeRelative fields: the previous stage, an up or down status, and the percent change in amount. Then register the dataset and run it."
lang: en
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: "Previous stage and change"
icon: trending-up
permalink: /en/dataflows/how-to-show-the-previous-stage/
video: "fiVVRLc58Yw"
start: 1515
end: 1776
moments:
  - at: 1518
    label: "Previous stage from a source field"
  - at: 1587
    label: "Up, down or no change with SAQL"
  - at: 1613
    label: "Add an arrow icon to the text"
  - at: 1662
    label: "Percent change in amount"
  - at: 1715
    label: "Register the dataset and run"
questions:
  - q: "When do you use a source field and when a SAQL expression in computeRelative?"
    a: "Use a source field to copy one value from another row. Use a SAQL expression when you compare or calculate, for example current(Amount) minus previous(Amount)."
  - q: "How do you write percent change from the previous row?"
    a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Set a default for the first row, which has no previous amount."
snippets:
  - title: "Status and percent change"
    lang: json
    code: |
      [
        {
          "name": "ChangeStatus",
          "label": "Change Status",
          "expression": {
            "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
            "type": "Text",
            "default": "No Change"
          }
        },
        {
          "name": "AmountChangePct",
          "label": "Amount Change %",
          "expression": {
            "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
            "type": "Numeric",
            "scale": 2,
            "default": "0"
          }
        }
      ]
---
Each field in a computeRelative node is one of two types.

**Source field.** You copy a value as it is. For the previous stage, choose the stage field, set the offset to previous, and use "N/A" as the default.

**SAQL expression.** You compare or calculate. Wrap each field in `current()` or `previous()`.

- The status field is a `case`: more than before is up, less than before is down, anything else is no change. You can even paste an arrow character into the text.
- The percent field takes the difference, divides it by the old amount and multiplies by 100. Set the type to Numeric and choose how many decimals you want.

The first snapshot of each deal has no earlier amount, so set a default. Zero is easy to use in charts, but it also looks like "no change".

Finish with a register node, then update, run, and check a few rows by hand.
