---
title: "Dataflow best practices and common problems"
description: "How to handle different levels of detail, fill missing dates with a calendar dataset, and decide what belongs in the dataflow and not in the dashboard."
lang: en
section: dataflows
number: 15
slug: best-practices-and-common-problems
nav: "Best practices"
icon: badge-check
permalink: /en/dataflows/best-practices-and-common-problems/
video: "RMf50gmKnng"
start: 1561
end: 1735
moments:
  - at: 1567
    label: "Data at different levels of detail"
  - at: 1600
    label: "Fill missing dates with a calendar"
  - at: 1640
    label: "Choose the right node"
  - at: 1670
    label: "Combine data before the dashboard"
  - at: 1700
    label: "Add shared fields to every dataset"
  - at: 1710
    label: "Where to read more"
questions:
  - q: "Quotas are monthly and opportunities are single deals. How do you combine them?"
    a: "Bring both to the same level first, for example sum the opportunities by owner and month. Joining them directly repeats the quota on every deal and makes the total too high."
  - q: "A line chart skips the months without sales. How can you fix it?"
    a: "Use fill() in SAQL to add the missing dates, or keep a calendar dataset with every date and join your data to it."
  - q: "Why add fields such as region and owner to every dataset?"
    a: "Connected data sources need a field that exists in both datasets. With shared fields, one filter can work on all charts without a binding."
links:
  - title: "Trailhead: Study Up on the Data Layer"
    url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Different levels of detail.** Targets are per month, deals are per deal. If you join them directly, the target repeats on every deal. Bring both to the same level first. Recipes have an aggregate step that makes this easier than in a dataflow.

**Missing dates.** A month without sales does not exist in the data, so a chart skips it. One fix is a CSV file with every date for the past and future years. Use it as the left source and join your data to it. SAQL also has a `fill` function that does this in the chart.

Three good habits:

1. Combine data before the dashboard. It then needs less SAQL.
2. Create fields in the dataflow or recipe, so every chart uses the same rule.
3. Put the same lookup fields, such as region and owner, in all your datasets. Then you can connect them on a dashboard with a few clicks.

Keep the official data integration guide close. It lists every node and setting.
