---
title: "Why is my CRM Analytics dashboard slow?"
description: "Too many queries, bindings and list filters make a dashboard slow. Learn what runs when it opens and five changes that make it load faster."
lang: en
section: performance-tips
number: 1
slug: slow-dashboard
nav: "Why a dashboard is slow"
icon: gauge
permalink: /en/performance-tips/slow-dashboard/
video: "7GnANeEAS60"
start: 30
end: 168
moments:
  - at: 30
    label: "What runs when a dashboard opens"
  - at: 67
    label: "Network, computer and browser"
  - at: 104
    label: "Use fewer queries"
  - at: 122
    label: "Split the dashboard into pages"
  - at: 136
    label: "List filters with a start value"
  - at: 155
    label: "Global filters before bindings"
questions:
  - q: "A dashboard takes 20 seconds to open. What do you change first?"
    a: "Find the slowest queries, then reduce how many run at once: merge queries that differ only by measure, move charts to other pages, and replace bindings with faceting or connected data sources."
  - q: "Why do pages make a dashboard faster?"
    a: "Only the queries for the page on the screen have to run. The others wait until the user opens their page."
  - q: "Why can bindings slow down a dashboard?"
    a: "A binding needs the result of another query first, so the queries wait for each other and do not run side by side."
snippets:
  - title: "One query for three number widgets"
    lang: saql
    code: |
      q = load "opportunities";
      q = group q by all;
      q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
  - title: "Trailhead: Advanced Dashboard Techniques"
    url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
When a dashboard opens, a lot happens at once. Each chart, number and list has a query. Bindings wait for the result of other queries. Apex steps call code and wait for the answer. A slow network or an old computer adds to it.

These changes usually help the most:

1. **Share queries.** If you show total amount, average amount and number of deals, use one query with three measures and let three widgets read from it.
2. **Use pages.** Only the page on the screen needs its queries.
3. **Limit list filters.** Each list needs its own query. A list with a start value makes the others wait for that value.
4. **Prefer global filters.** They cut the data before other work starts.
5. **Avoid bindings where you can.** Faceting works inside one dataset, and connected data sources work between two.

Do not judge speed only on your own laptop. Ask someone who uses the dashboard to open it on their computer and their network.
