---
title: "What Einstein Discovery is good at, and what it is not"
nav: "Good fit or bad fit"
description: "Use Einstein Discovery to raise or lower an outcome. Do not use it for time series, free text, anomaly detection or next best action."
lang: en
section: einstein-discovery-intro
number: 12
slug: good-and-bad-fit
icon: thumbs-up
permalink: /en/einstein-discovery-intro/good-and-bad-fit/
video: "8j8znCSR_SU"
start: 1438
end: 1575
moments:
  - at: 1440
    label: "Insights backed by statistics"
  - at: 1456
    label: "Share what experts know"
  - at: 1482
    label: "A good fit"
  - at: 1495
    label: "A bad fit"
  - at: 1537
    label: "No text and no time series"
questions:
  - q: "Can you use Einstein Discovery to forecast next quarter's revenue as a time series?"
    a: "No. It predicts the outcome of a single record from its fields. For a trend over time, use time series forecasting in a recipe or a dashboard query."
  - q: "Why is Einstein Discovery weak at finding anomalies?"
    a: "It learns patterns that many rows share. An anomaly is rare by definition, so there is little for the model to learn from."
links:
  - title: "Trailhead: Explore Einstein Discovery features"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-quick-look/meet-einstein-discovery
---
Set expectations before the project starts. Einstein Discovery will not surprise you every day. Much of what it finds is already known by the few people who understand the business best. The gain is that the finding is now tested with numbers and that everybody else can use it too.

**A good fit:** you want to raise or lower an outcome, and you have past records with a known result. You get patterns, reasons and suggestions.

**A bad fit:**

- choosing the next best offer or action for a customer
- finding which products are bought together
- finding rare, strange records
- reading free text, such as emails or comments
- forecasting a value over time, such as a share price in 20 days

For the last one CRM Analytics has other tools. Recipes and dashboards can both do time series forecasts. In the video this was still a pilot in recipes.

Some people reshape their data to make a bad case fit. Check first whether another tool does the job.
