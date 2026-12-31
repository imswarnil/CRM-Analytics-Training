---
title: "Fix it in the data or on the dashboard?"
nav: "Data or dashboard layer"
description: "A calculation can live in a recipe or on one dashboard. Put it in the data if many dashboards need it, and on the dashboard if it is a one-off."
lang: en
section: technical-terms
number: 2
slug: fix-it-in-the-data-or-on-the-dashboard
icon: scale
permalink: /en/technical-terms/fix-it-in-the-data-or-on-the-dashboard/
video: "gIba679YfL0"
start: 138
end: 219
moments:
  - at: 138
    label: "Two places to solve a problem"
  - at: 150
    label: "Solve it in the data"
  - at: 178
    label: "Solve it on the dashboard"
  - at: 194
    label: "What it costs you later"
questions:
  - q: "When would you calculate a field in a recipe and not in a dashboard query?"
    a: "When more than one dashboard needs it, or when it is slow to calculate. It is then worked out once per run and has the same meaning everywhere."
  - q: "What is the risk of keeping business logic in dashboard queries?"
    a: "Each dashboard has its own copy. When the rule changes, someone has to find and change every copy, and one is usually forgotten."
---
Most problems in analytics can be solved in two places.

**In the data.** A recipe or a dataflow joins objects and calculates new fields before anyone opens a dashboard. The dataset arrives almost ready, so building charts on it is easy.

**On the dashboard.** Here you can connect two datasets, write a query by hand in SAQL, or use bindings in the dashboard JSON.

The dashboard way is often quicker for the first version. You need no access to the data jobs and no new run. The price comes later: the second dashboard that needs the same number needs the same work, and so does the third.

A simple rule: if the logic is a business definition, such as "active customer", put it in the data. If it is only about how one screen behaves, put it on the dashboard.

Your team matters as well. A data specialist and a dashboard designer will choose differently, and both answers can work as long as you agree on one.
