---
title: "Remove duplicate rows in a dataflow"
description: "Keep only the latest row for each record. Sort by date descending, mark the newest row with computeRelative, then use a filter node to drop the rest."
lang: en
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: "Remove duplicate rows"
icon: copy-x
permalink: /en/dataflows/how-to-remove-duplicate-rows/
video: "RMf50gmKnng"
start: 11
end: 426
moments:
  - at: 15
    label: "The goal: one row per opportunity"
  - at: 58
    label: "Add a second computeRelative node"
  - at: 86
    label: "Sort descending so the newest is first"
  - at: 177
    label: "See how the flag works"
  - at: 254
    label: "Filter on the flag"
  - at: 344
    label: "Check both datasets"
questions:
  - q: "How do you keep only the latest record per customer in a dataflow?"
    a: "Partition by the customer and sort by date descending in a computeRelative node. Mark the row that has no previous row, then keep only the marked rows with a filter node."
  - q: "How do you write a filter node that keeps rows where Status is Open?"
    a: "Status:EQ:Open, without quotes. The comparison is case-sensitive. You can also turn on Use SAQL and write a SAQL condition."
snippets:
  - title: "Filter node: keep the newest row"
    lang: json
    code: |
      {
        "Keep_Latest": {
          "action": "filter",
          "parameters": {
            "source": "Add_DupFlag",
            "filter": "DupFlag:EQ:N/A"
          }
        }
      }
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
You have several rows for each opportunity and want only the newest. There is no "last" function, so sort the other way.

1. Add a computeRelative node from the same loaded dataset.
2. Partition by opportunity, and order by snapshot date, **descending**. Now the newest row is first in its group.
3. Add a field called DupFlag. It takes the opportunity name from the previous row, with "N/A" as the default.
4. The newest row has nothing before it, so it gets "N/A". Every older row gets a name.
5. Add a filter node with `DupFlag:EQ:N/A`.
6. Register the result as a new dataset.

One loaded dataset can feed two branches. You do not have to load it again.

The filter has its own short syntax with no quotes. Upper and lower case matter. If the result is empty, check that first.

After the run, open both datasets as a table. The first has all months. The second should have one row per opportunity.
