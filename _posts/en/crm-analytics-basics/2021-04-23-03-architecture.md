---
title: "CRM Analytics architecture: how data flows"
description: "Data arrives from Salesforce objects, connectors, CSV files or an API, is prepared, then feeds datasets and dashboards. Live connections can skip the copy."
lang: en
section: crm-analytics-basics
number: 3
slug: architecture
nav: "Architecture"
icon: network
permalink: /en/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Ways to bring data in"
  - at: 581
    label: "Live and output connections"
  - at: 628
    label: "Why it does not slow down your org"
questions:
  - q: "How does data get into CRM Analytics?"
    a: "Through the local Salesforce connection, connectors to other clouds, a CSV upload, or the External Data API, which ETL tools can also use."
  - q: "What is a live dataset?"
    a: "A live dataset queries an outside source such as Snowflake directly, without copying the rows. Use it when the data is too large to copy or must be current."
---
CRM Analytics sits next to your Salesforce org, in the same cloud. Data can reach it in several ways:

- The built-in local connection reads standard and custom Salesforce objects.
- Connectors read other Salesforce clouds and other cloud systems.
- You can upload a CSV file.
- An ETL tool, or your own API code, can push data in.

The data lands in a preparation layer. There you join sources, add calculated fields and save datasets. Dashboards, stories and predictions are built on those datasets.

Copying is not the only option. A live connection queries a source such as Snowflake where it is, without storing the rows. An output connection works the other way and sends prepared data out, for example to Amazon S3 or Snowflake.

People often worry that heavy queries will slow down Salesforce. They will not, because analytics runs on its own hardware, apart from the database that holds your records.
