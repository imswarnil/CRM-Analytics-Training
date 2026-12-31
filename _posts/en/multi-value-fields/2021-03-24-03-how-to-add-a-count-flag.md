---
title: "Add a count flag to case rows in a dataflow"
nav: "Add a count flag"
description: "Give every case a field with the value 1. When cases are added up to their account, the sum of these ones is the number of cases."
lang: en
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: /en/multi-value-fields/how-to-add-a-count-flag/
video: "pjW57Q8pi70"
start: 279
end: 464
moments:
  - at: 279
    label: "The goal: cases per account"
  - at: 319
    label: "Load accounts and cases"
  - at: 361
    label: "Add a compute expression"
  - at: 402
    label: "Why the value is always 1"
  - at: 444
    label: "Scale, default and save"
questions:
  - q: "How do you count child records if a lookup can only add numbers?"
    a: "Add a numeric field with the value 1 to every child row. Adding the ones gives the number of rows."
  - q: "What is the difference between computeExpression and computeRelative in a dataflow?"
    a: "computeExpression works with the fields of one row. computeRelative can look at other rows of the same group, for example the previous value."
snippets:
  - title: "The flag as a dataflow node"
    lang: json
    code: |
      "Add_Case_Count": {
        "action": "computeExpression",
        "parameters": {
          "source": "Load_Cases",
          "mergeWithSource": true,
          "computedFields": [
            {
              "name": "CaseCount",
              "label": "Case Count",
              "type": "Numeric",
              "precision": 18,
              "scale": 0,
              "defaultValue": "1",
              "saqlExpression": "1"
            }
          ]
        }
      }
---
The goal is a dataset of accounts in which each account knows how many cases it has. The lookup can add numbers but it cannot count, so first we give it something to add.

1. Create a new dataflow.
2. Add an **edgemart** node that loads the Accounts dataset, and a second one for Cases. Both come from the Sales Analytics app. Search by API name, which can differ from the label.
3. Add a **computeExpression** node with cases as the source.
4. Add one numeric field, for example `CaseCount`, with the expression `1`.
5. Set the scale to 0 and the default to 1, then save.

Now every case row carries a one. If account A1 has three cases, three ones will meet at A1 and make three.

In a recipe you can do the same with a formula field, or skip the flag and use an **Aggregate** node that counts the rows per account.
