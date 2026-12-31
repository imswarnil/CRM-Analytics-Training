---
title: "Dataflow filter node or sfdcDigest filter?"
description: "A filter on the sfdcDigest node can remove rows from other datasets too. Use a filter node, and learn to set default values and the fiscal year offset."
lang: en
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: "Filter node or digest"
icon: funnel
permalink: /en/dataflows/filter-node-or-digest-filter/
video: "RMf50gmKnng"
start: 1349
end: 1561
moments:
  - at: 1349
    label: "Add a filter node"
  - at: 1410
    label: "The risk of a filter on the digest"
  - at: 1473
    label: "Filter at the source on purpose"
  - at: 1486
    label: "Add a missing field"
  - at: 1499
    label: "Set the fiscal month offset"
  - at: 1521
    label: "Default values for dimensions"
questions:
  - q: "At which levels can you filter Salesforce data before it reaches a dataset?"
    a: "On the connected object, which removes the rows for everything that uses it, or in a filter node, which affects only that branch of the dataflow."
  - q: "The company's fiscal year starts in October. What do you change?"
    a: "Set the fiscal month offset to 9 on the date fields in the dataflow. Use the same offset for all dates in a dataset, or fiscal filters can give wrong results."
  - q: "Some rows are missing from a bar chart grouped by region. What could be the cause?"
    a: "Rows with a null region. Give the dimension a default value such as N/A, so they appear as their own group."
snippets:
  - title: "Filter node with SAQL"
    lang: json
    code: |
      {
        "Keep_Open_Stages": {
          "action": "filter",
          "parameters": {
            "source": "Extract_Opportunity",
            "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
          }
        }
      }
links:
  - title: "Trailhead: Extract Salesforce Data into CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
The sfdcDigest node has a box for filter conditions. Be careful with it. With data sync, many dataflows can share one synced object. If you limit opportunities to this year for your own dataset, another team that needs all years can lose rows and will not know why.

A simple rule:

- To filter **one dataset**, add a filter node after the digest.
- To keep rows out of **every dataset**, filter the connected object in the sync settings. Do this on purpose, and tell the others.

The digest node is still where you set up fields:

- **Missing field:** select it here, and it moves on to the next nodes.
- **Fiscal year:** open a date field and set the fiscal month offset. It is the number of months after January, so October is 9.
- **Default value:** give each dimension a default such as "N/A". Empty values can drop out of groups.
- **Multi-select picklist:** mark it as multi-value and set the separator.
