---
title: "Ways to load data into CRM Analytics"
nav: "Ways to load data"
description: "Compare data sync, trended Salesforce reports, CSV upload, ETL tools and output connections, and see which route suits which kind of data."
lang: en
section: creating-datasets
number: 2
slug: load-options
icon: waypoints
permalink: /en/creating-datasets/load-options/
video: "-0mp2mUjyVI"
start: 114
end: 397
moments:
  - at: 114
    label: "The whole data picture"
  - at: 164
    label: "Trend a Salesforce report"
  - at: 239
    label: "Data sync as a staging area"
  - at: 278
    label: "Dataset builder and recipes"
  - at: 307
    label: "ETL tools and the API"
  - at: 338
    label: "Send data out again"
questions:
  - q: "What is the benefit of incremental sync?"
    a: "It brings in only the records that changed since the last sync, so jobs finish faster and can run more often than a full reload."
  - q: "How can a user keep the history of a Salesforce report without building a recipe?"
    a: "With the option to trend a report in Analytics. It runs the report on a schedule and adds each result to a dataset. It is simple but gives little control over the data."
  - q: "Can CRM Analytics send data to other systems?"
    a: "Yes. A recipe can write its result to an output connection such as Snowflake or Amazon S3, not only to a dataset."
links:
  - title: "Trailhead: Extract External Data into CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
Data can reach a dataset by several routes:

- **Data sync** copies Salesforce objects, or tables from other clouds, into a staging area. Each object stays separate there. A recipe or dataflow then combines them into a dataset.
- **Trending a report** runs an existing Salesforce report daily, weekly or monthly and stores each result. It needs its own permission.
- **CSV upload** is a manual, one-time load.
- **ETL tools and the API** push data straight into a dataset from systems you manage elsewhere.

It also works in the other direction. Output connections let you send prepared data to places such as Snowflake or Amazon S3.

Sync is the route you will use most. It can run often, and an incremental sync fetches only what changed. Trended reports are handy if you already live in reports, but give little control.

Keep the order in mind: sync first, then the recipe or dataflow. If the recipe runs before sync has finished, your new dataset is built from old records.
