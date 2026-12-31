---
title: "Where a dataflow fits in CRM Analytics"
description: "A dataset can come from a report, data sync, a CSV file or an API. See where the dataflow sits between them and why the order of your schedules matters."
lang: en
section: dataflow-editor
number: 1
slug: where-it-fits
nav: "Where dataflows fit"
icon: map
permalink: /en/dataflow-editor/where-it-fits/
video: "fiVVRLc58Yw"
start: 23
end: 205
moments:
  - at: 23
    label: "The map of all data sources"
  - at: 84
    label: "Data sync and connected objects"
  - at: 125
    label: "CSV files and API uploads"
  - at: 149
    label: "Recipe or dataflow after loading"
  - at: 191
    label: "Three schedules to keep in order"
questions:
  - q: "Data sync, a dataflow and a recipe all run every night. In what order should they run?"
    a: "Data sync first, then the dataflow or recipe that reads the synced objects, then anything that reads the datasets they create. If the order is wrong, a job finishes without error but works with yesterday's data."
  - q: "Does every dataset come from a dataflow or a recipe?"
    a: "No. A CSV upload, a trended Salesforce report and the External Data API can each create a dataset directly."
links:
  - title: "Trailhead: Extract Salesforce Data into CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Data can reach a dataset by four common roads:

- A Salesforce report that is trended on a schedule. It writes straight into a dataset.
- Salesforce objects, or outside systems with a connector. Data sync copies them first, then a dataflow or recipe reads the copy.
- A CSV file you upload by hand.
- An ETL tool or your own code that sends data through the API.

Once the data is inside, a recipe or a dataflow can combine it. A dataflow can also add fields while the dataset is being built.

The part people forget is timing. Sync, dataflows and recipes each have their own schedule. If a dataflow starts before the sync has finished, nothing fails, but users see old numbers. Leave enough time between them, or schedule a job to start when the one before it is done.

For new work, look at recipes first. Many orgs still run dataflows, so you need to be able to read and fix them.
