---
title: "Partition and sort rows in computeRelative"
description: "computeRelative gives wrong answers if rows are not grouped and sorted. Load a CSV dataset with edgemart, partition by opportunity and order by date."
lang: en
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: "Partition and sort order"
icon: list-ordered
permalink: /en/dataflows/how-to-partition-and-sort-rows/
video: "fiVVRLc58Yw"
start: 1308
end: 1515
moments:
  - at: 1308
    label: "Why the row order matters"
  - at: 1332
    label: "Create a separate dataflow"
  - at: 1343
    label: "Load the CSV dataset with edgemart"
  - at: 1402
    label: "Choose the partition and the order"
  - at: 1443
    label: "See the result in a spreadsheet"
questions:
  - q: "What do partition by and order by do in computeRelative?"
    a: "Partition by puts the rows of one item together, such as one opportunity. Order by sorts the rows inside that group, so previous and next have a clear meaning."
  - q: "What does previous() return for the first row of a partition?"
    a: "There is no earlier row, so you get null or the default value you set. It never takes a row from another partition."
snippets:
  - title: "Group by opportunity, oldest row first"
    lang: json
    code: |
      {
        "Add_Previous_Values": {
          "action": "computeRelative",
          "parameters": {
            "source": "Load_Snapshots",
            "partitionBy": ["OpportunityId"],
            "orderBy": [
              { "name": "SnapshotDate", "direction": "asc" }
            ],
            "computedFields": [
              {
                "name": "PrevStage",
                "label": "Previous Stage",
                "expression": {
                  "sourceField": "Stage",
                  "offset": "previous()",
                  "default": "N/A"
                }
              }
            ]
          }
        }
      }
---
"Previous" means nothing until the rows are in order. The uploaded file is sorted by month, so the row above an opportunity belongs to a different opportunity. Fix that before you add any field.

1. Create a new dataflow for this exercise.
2. Add an edgemart node and choose the CSV dataset. It was not built in this dataflow, so it has to be loaded.
3. Add a computeRelative node with that node as its source.
4. Set **Partition by** to the opportunity.
5. Set **Order by** to the snapshot date, ascending.

Think of it as sorting a spreadsheet. All rows of the first opportunity come together, oldest at the top, then all rows of the second one.

The first row in each group has nothing before it. Give the field a default such as "N/A", so it does not stay empty.

Our file uses the opportunity name. In real data, use the record ID, because two deals can share a name and would then be mixed into one group.
