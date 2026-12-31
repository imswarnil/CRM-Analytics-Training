---
title: "Data Manager tour"
description: "See where jobs, dataflows, recipes, datasets and connected data live in Data Manager, and how to add a Salesforce object or an outside connection."
lang: en
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Data Manager tour"
icon: server-cog
permalink: /en/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "Jobs, dataflows and recipes"
  - at: 1243
    label: "Connected data"
  - at: 1286
    label: "Add a connection"
questions:
  - q: "A dataset was not updated this morning. Where do you look first?"
    a: "Open the jobs monitor in Data Manager. Find the sync, recipe or dataflow that failed, read the error, fix the cause and run it again."
  - q: "How do you add a new Salesforce field to a dataset?"
    a: "Check that the Integration User can read the field. Add it to the synced object, run data sync, then add the field in the recipe and run the recipe."
---
Data Manager is the workplace for the data layer. You can open it from Analytics Studio. The main areas are:

- **Jobs**: what ran, what is running and what failed.
- **Dataflows and recipes**: the instructions that build datasets.
- **Datasets**: every dataset in the org, whether a person or an app created it.
- **Connected data**: the objects and tables that sync has brought in.
- **Connections**: where the data comes from and where it can be sent.

To bring in more Salesforce data, open the local connection, pick the object, then pick the fields on the next screen. You can also begin in a recipe and add objects there.

To add an outside source, create a new connection and choose a connector. These mostly reach cloud systems. For a database inside your network, use a tool such as MuleSoft or another ETL product to push the data in. Pushed data can arrive directly as a dataset, so do not expect to find it under connected data.
