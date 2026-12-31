---
title: "CRM Analytics architecture: how data flows"
description: "Data arrives from Salesforce objects, connectors, CSV files or an API, is prepared, then feeds datasets and dashboards. Live connections can skip the copy."
lang: en
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /en/crm-analytics-basics/crm-analytics-architecture/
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
