---
title: "Set up data sync: fields, filters and schedule"
nav: "Fields, filters, schedule"
description: "Open Connect in Data Manager to see synced objects, filter large ones at the source, and give each connection its own schedule."
lang: en
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: /en/data-sync/how-to-set-filters-and-a-schedule/
video: "Dll-NX8n5ys"
start: 196
end: 385
moments:
  - at: 207
    label: "Find Connect in Data Manager"
  - at: 246
    label: "Which fields are synced"
  - at: 273
    label: "Filter rows at the source"
  - at: 320
    label: "Run it now or change the mode"
  - at: 339
    label: "Schedule each connection"
questions:
  - q: "An object has 50 million rows and the dashboard needs two years. Where do you filter?"
    a: "In the sync settings of the object, so only those rows are copied. Every dataset built from the copy gets the filter, so make sure nobody needs older data."
  - q: "A new Salesforce field does not appear in your recipe. What do you check?"
    a: "Check that the field is selected in the synced object and that the sync ran afterwards. Then check that the Integration User has read access to it."
---
Everything about sync is under **Connect** in Data Manager. The first connection is your own Salesforce org. Connectors for other sources, such as Redshift or another org, are added here too.

**Fields.** Click an object to see which fields are copied. CRM Analytics copies only the ones that somebody asked for, not the whole object.

**Filter.** You can add a filter to an object. With 50 million opportunities and a need for only this year and last year, the filter may bring that down to 10 million. Every job after it is faster.

**Mode.** For each object you can choose full or incremental.

**Schedule.** Each connection has its own schedule, so the Salesforce data can sync every hour and the warehouse once a night.

Be careful with the filter. It applies to all datasets that use this object. If a colleague later needs five years of history, their dataset will show two years and no warning. Write down which filters you set and why.
