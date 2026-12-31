---
title: "Dynamic reference line: a hidden query for the goal"
description: "Replace a fixed goal of 5 million with a live average. Create a query that is on no widget, note its ID and field name, and find the goal in the JSON."
lang: en
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: "Hidden query for a goal"
icon: target
permalink: /en/bindings/how-to-calculate-a-hidden-average/
video: "gGfPFYeHgh8"
start: 1132
end: 1402
moments:
  - at: 1132
    label: "A goal that follows the selection"
  - at: 1181
    label: "Which dashboard to use"
  - at: 1232
    label: "Create the average query"
  - at: 1271
    label: "Check the name of the measure"
  - at: 1300
    label: "Why it is a result binding"
  - at: 1312
    label: "Find the reference line in the JSON"
questions:
  - q: "A query is on no widget. Can other widgets still use it?"
    a: "Yes. It runs with the dashboard, and a result binding can use its rows."
  - q: "How do you find the exact name of a measure for a binding?"
    a: "Open the SAQL view of the query and look at the alias after as. The average of Amount is usually avg_Amount."
snippets:
  - title: "The query behind the goal"
    lang: saql
    code: |
      q = load "opportunities";
      q = group q by all;
      q = foreach q generate avg('Amount') as 'avg_Amount';
      q = limit q 2000;
links:
  - title: "Set the reference line and label"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
A reference line with a fixed value says the same thing for every industry. A better line shows the average of what is selected now.

You need a query that calculates it:

1. Create a query on the same dataset as the chart. Faceting then keeps it in step with the selections.
2. Choose the average of amount, with no grouping. It returns one row.
3. Open its SAQL view and note the name of the measure, such as `avg_Amount`.
4. Leave the query off the page. 

Nobody can click on a query that is not on the page, so the binding has to use `.result`.

Then search the JSON for the text of your reference line. If you added the line in the chart widget, it appears once, under the widget. If you added it while building the query, it appears in the query as well. The one under the widget is what users see.

Today you can also create a dynamic reference line without code.
