---
title: "Snapshot data to see trends over time"
nav: "Snapshots for trends"
description: "Salesforce mostly stores how a record looks today. Save a dated copy every day or week and you can show how the pipeline changed over time."
lang: en
section: apps
number: 3
slug: how-snapshots-show-trends
icon: camera
permalink: /en/apps/how-snapshots-show-trends/
video: "VpHRUao0AF0"
start: 312
end: 380
moments:
  - at: 312
    label: "Try the apps yourself"
  - at: 326
    label: "What a snapshot does"
  - at: 340
    label: "Snapshot a dataset or an object"
questions:
  - q: "Why do you need snapshots to report on pipeline trends?"
    a: "The opportunity record holds only its current amount and stage. A dated copy from each day or week lets you compare then and now, even for fields without history tracking."
  - q: "How do you build a snapshot without a template?"
    a: "Use a recipe that reads the current rows, adds the run date, appends them to the rows saved earlier and writes back to the same dataset. Schedule it daily or weekly."
  - q: "What is the main risk of daily snapshots?"
    a: "Row growth. 50,000 open deals copied daily pass 18 million rows in a year. Copy only the rows and fields you need, choose weekly if that is enough, and remove old dates."
---
Ask Salesforce for last month's pipeline and you have a problem. The opportunity shows today's amount and stage, and yesterday's value is mostly gone.

A snapshot solves this. You save a copy of the rows on a schedule, each with its date. After some weeks you can compare any two dates and draw a line between them.

The video shows a template for this, Snapshot Analytics. It can copy an existing dataset, or start from a Salesforce object and include related objects up to three levels. If your org does not offer it, a scheduled recipe that appends to its own dataset does the same work.

Start early. A snapshot cannot recover the past, so history begins on the day you switch it on.

Then keep it small. Each run adds rows, so pick the open deals and a handful of fields. And always filter a chart to a date, or you will add up the same deal once for each copy.
