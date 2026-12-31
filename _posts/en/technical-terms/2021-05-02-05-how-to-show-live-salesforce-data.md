---
title: "Show live Salesforce data with a SOQL step"
nav: "Live data with SOQL"
description: "A SOQL step reads Salesforce directly, so a dashboard can show today’s cases before the next data job runs. Use it for one or two numbers only."
lang: en
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: /en/technical-terms/how-to-show-live-salesforce-data/
video: "gIba679YfL0"
start: 434
end: 506
moments:
  - at: 441
    label: "Why dataset numbers can be old"
  - at: 456
    label: "Query Salesforce directly"
  - at: 480
    label: "Mind the performance"
questions:
  - q: "A dashboard must show cases created in the last hour. The dataset refreshes at night. What do you suggest?"
    a: "Add a SOQL step for that one number, so it reads Salesforce directly. Keep the rest on the dataset, because many SOQL steps slow the dashboard down."
  - q: "How does a SOQL step behave with faceting?"
    a: "It does not support it. If a click elsewhere should filter the result, you have to pass the selection with a binding."
snippets:
  - title: "Count the cases opened today"
    lang: json
    code: |
      "CasesToday": {
        "type": "soql",
        "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
        "strings": [],
        "numbers": ["total"],
        "groups": [],
        "selectMode": "none"
      }
links:
  - title: "Salesforce Developers: soql step type"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
A dataset is a copy. If the last job ran at midnight, a case opened this morning is not in it. For most charts that is fine. For a number like "cases opened today for this account" it is not.

A **SOQL step** solves this. It skips the dataset and asks Salesforce directly each time the dashboard loads. The query is written in SOQL, the same language Salesforce developers use, and it goes in the dashboard JSON.

Know three things before you use it:

- Every field in the query must also be listed as a string, a number or a group.
- The viewer needs access to the object and its fields, and gets only the records Salesforce lets them see.
- It does not facet with the other charts.

It also puts work on the live system and is slower than a dataset query. One or two per dashboard are fine. If most of your charts need live data, a Salesforce report is probably the better tool.
