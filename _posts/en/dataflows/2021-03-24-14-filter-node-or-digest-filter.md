---
title: Dataflow filter node or sfdcDigest filter?
description: A filter on the sfdcDigest node can remove rows from other datasets too. See when to use a filter node and when to filter the source object.
lang: en
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Filter node or digest
icon: funnel
permalink: "/en/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Add a filter node
- at: 1410
  label: The risk of a filter on the digest
- at: 1473
  label: Filter at the source on purpose
questions:
- q: At which levels can you filter Salesforce data before it reaches a dataset?
  a: On the connected object, which removes the rows for everything that uses it, or in a filter node, which affects only that branch of the dataflow.
- q: Why can a filter on the sfdcDigest node surprise another team?
  a: Data sync can feed one synced object to many dataflows. A filter placed there can remove rows that another dataset needs.
snippets:
- title: Filter node with SAQL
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
- title: 'Trailhead: Extract Salesforce Data into CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
The sfdcDigest node has a box for filter conditions. Be careful with it. With data sync, many dataflows can share one synced object. If you limit opportunities to this year for your own dataset, another team that needs all years can lose rows and will not know why.

A simple rule:

- To filter **one dataset**, add a filter node after the digest.
- To keep rows out of **every dataset**, filter the connected object in the sync settings. Do this on purpose, and tell the others.
