---
title: "Start with a CSV: two phases of a prediction project"
nav: "Start small, then build"
description: "Load a quick CSV first, find the 25 to 30 fields that matter, and only then build the real data flow. Do not wait for perfect data."
lang: en
section: einstein-discovery
number: 11
slug: why-start-with-a-csv
icon: footprints
permalink: /en/einstein-discovery/why-start-with-a-csv/
video: "8j8znCSR_SU"
start: 1108
end: 1438
moments:
  - at: 1117
    label: "Phase 1: a quick CSV"
  - at: 1143
    label: "Do not start with data pipelines"
  - at: 1233
    label: "Good enough, and live"
  - at: 1259
    label: "What about messy data?"
  - at: 1314
    label: "Refresh, durations and flags"
  - at: 1406
    label: "How will people use it?"
questions:
  - q: "Why start an Einstein Discovery project with a CSV file?"
    a: "You learn in hours which fields matter. If you build the full data pipeline first, you spend weeks on fields the model may never use."
  - q: "How often should you refresh a deployed model?"
    a: "Not every day. Refresh it when accuracy drops, when the business changes, or on a plan such as every few months. The scores can still be updated daily."
  - q: "Why is a duration often a better input than a date?"
    a: "A date such as 3 May 2019 will not come again. \"24 months with the same phone\" can be compared between customers and still makes sense next year."
---
Many projects get stuck before the first model, because the team tries to connect every system first. Work in two phases instead.

**Phase 1.** Export some CSV files and load them. Run a story, read the warnings, change something and run it again. You may begin with 200 fields, but in the end a model normally uses about 25 to 30.

**Phase 2.** Now you know which fields matter. Build the real data flow for those only, with joins, durations such as "months since last order", and flags based on a condition.

The data does not have to be perfect. If errors are spread evenly over all groups, they do less harm. If one region has much worse data than the others, fix that first, because the model will learn the errors as if they were facts.

A model that helps users today is often worth more than another month of work for 2% better accuracy.

Also decide early where people will see the result: on a record page, in a dashboard with the top ten, or in another system.
