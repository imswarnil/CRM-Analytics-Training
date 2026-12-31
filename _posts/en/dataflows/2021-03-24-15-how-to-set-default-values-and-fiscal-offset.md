---
title: Default values and fiscal month offset in a dataflow
description: Select a missing field on the sfdcDigest node, set the fiscal month offset on dates, and replace empty dimension values with a default such as N/A.
lang: en
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Defaults and fiscal offset
icon: calendar-cog
permalink: "/en/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: Add a missing field
- at: 1499
  label: Set the fiscal month offset
- at: 1521
  label: Default values for dimensions
- at: 1542
  label: Multi-value fields
questions:
- q: The company's fiscal year starts in October. What do you change?
  a: Set the fiscal month offset to 9 on the date fields in the dataflow. Use the same offset for all dates in a dataset, or fiscal filters can give wrong results.
- q: Some rows are missing from a bar chart grouped by region. What could be the cause?
  a: Rows with a null region. Give the dimension a default value such as N/A, so they appear as their own group.
links:
- title: 'Trailhead: Extract Salesforce Data into CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
The sfdcDigest node is where you set up the fields you read from Salesforce. Click the node to change them.

- **Missing field:** open the field list, select the field, and it moves on to the next nodes.
- **Fiscal year:** open a date field and set the fiscal month offset. It is the number of months after January, so October is 9.
- **Default value:** give each dimension a default such as "N/A". Empty values can spoil your groups, and a bar chart may not show you that they are there.
- **Multi-value field:** mark it as multi-value and set the separator.

A change on the digest node flows to every node below it. Update the dataflow and run it, then check the new values in the dataset.
