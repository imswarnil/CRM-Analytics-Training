---
title: "Find slow queries with Dashboard Inspector"
description: "Open Dashboard Inspector to see how long each query takes and find the slowest one. Also prepare large files and join keys, and test with real volumes."
lang: en
section: performance-tips
number: 3
slug: dashboard-inspector
nav: "Dashboard Inspector"
icon: scan-search
permalink: /en/performance-tips/dashboard-inspector/
video: "7GnANeEAS60"
start: 271
end: 371
moments:
  - at: 271
    label: "Sort large files before the upload"
  - at: 287
    label: "Replace composite keys"
  - at: 305
    label: "Test with a large dataset"
  - at: 319
    label: "Open Dashboard Inspector"
  - at: 337
    label: "Find the slowest query"
questions:
  - q: "What does Dashboard Inspector show you?"
    a: "The queries that ran on the dashboard and the time each one took. It helps you decide which query to fix first."
  - q: "How do you join two datasets that match on two fields?"
    a: "You can use both fields as keys, but on large data it is better to combine them into one text field on each side and join on that."
snippets:
  - title: "One key from two fields"
    lang: saql
    code: |
      'AccountId' + "-" + 'ProductCode'
---
Do not guess which chart is slow. Dashboard Inspector tells you.

1. Open the dashboard in view mode.
2. Open the menu and choose Dashboard Inspector.
3. Look at the list of queries and the time for each.
4. Start with the biggest number. Simplify that query, or move its work into the recipe.
5. Reload and compare.

Fix one query at a time, or you will not know which change helped. If the dashboard has pages, check each page, because you only see the one that is open. Today the inspector also has a performance check that lists advice.

Three more tips for large data:

- **Large files:** sort the rows by the fields people filter on most, such as region, country or date, before you upload.
- **Joins on several fields:** build one key field on both sides and join on it.
- **Test early with many rows.** If the first large test is in production, your users are the ones who find the problem.
