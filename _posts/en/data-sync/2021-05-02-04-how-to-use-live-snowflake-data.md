---
title: "Live Snowflake data and output connections"
nav: "Live data and output"
description: "Query a Snowflake table live from a dashboard without copying it, and send prepared data out to S3 or Snowflake with an output connection."
lang: en
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: /en/data-sync/how-to-use-live-snowflake-data/
video: "Dll-NX8n5ys"
start: 385
end: 535
moments:
  - at: 389
    label: "Connect through MuleSoft"
  - at: 402
    label: "Copy the table or query it live"
  - at: 441
    label: "Create a live dataset"
  - at: 465
    label: "Send data out to S3 or Snowflake"
  - at: 516
    label: "Find it under live datasets"
questions:
  - q: "What is the difference between a synced Snowflake table and a live one?"
    a: "A synced table is copied into CRM Analytics on a schedule. A live one stays in Snowflake, and each dashboard query runs there, so data is current but speed depends on Snowflake."
  - q: "How do you send data from CRM Analytics to another system?"
    a: "Create an output connection, for example to S3 or Snowflake, and write to it from a recipe with an output node."
---
Not all data has to be copied. There are three ways to work with outside sources.

**Input connection.** The table is copied by data sync on a schedule. Recipes can then join it with Salesforce data.

**Live connection.** The table stays in Snowflake. You choose it, pick an app to store it in, and it appears in Analytics Studio as a live dataset. You explore it like any dataset, but each click sends a query to Snowflake and brings the answer back.

**Output connection.** Data goes the other way. A recipe writes its result to S3 or Snowflake, where other teams can use it.

Choose live when the table is very large or must be current. Choose a copy when you need to join it with Salesforce records or when speed for many users matters. With live data, every viewer's click is work for the warehouse, and somebody pays for that.

Salesforce's current name for the live option is direct data.
