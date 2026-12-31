---
title: "What is a dataset?"
nav: "What is a dataset?"
description: "A dataset is a compressed copy of related records, built to answer questions fast. See what goes into one and why you build it before any dashboard."
lang: en
section: datasets
number: 1
slug: what-is-a-dataset
icon: table-2
permalink: /en/datasets/what-is-a-dataset/
video: "-0mp2mUjyVI"
start: 15
end: 114
moments:
  - at: 15
    label: "Why data is copied in first"
  - at: 46
    label: "Related objects in one place"
  - at: 90
    label: "How the data is stored"
questions:
  - q: "What is a dataset in CRM Analytics?"
    a: "A stored, denormalized copy of data, often from several related objects. It is compressed and indexed so that lenses and dashboards can query many rows quickly."
  - q: "Does a dataset show live Salesforce data?"
    a: "No. It shows the data from the last run of the recipe or dataflow that builds it. Use a live connection or a direct Salesforce query when a widget needs current records."
---
A dataset is where CRM Analytics keeps the data behind your charts. Instead of reading Salesforce records each time someone opens a dashboard, it reads this prepared copy.

One dataset usually serves one subject. Take opportunities: each row holds the opportunity, and next to it you store details from related objects, such as the account name, its industry and the owner. Salesforce keeps those in three tables. The dataset puts them side by side, so a chart can group amounts by industry without joining anything.

The storage is compressed and indexed, which is why large volumes still answer quickly. You do not need to know the internals to use it.

Live connections and direct queries exist too, for widgets that must show the current state. For most work you will build datasets.

The thing to remember: it is a copy. If a number looks old, check when the dataset was last refreshed before you doubt the chart.
