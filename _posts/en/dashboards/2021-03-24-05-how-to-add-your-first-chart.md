---
title: "Create a query and add it to a chart widget"
nav: "Query first, then chart"
description: "Build a dashboard chart the slow way once: create the query, name it, sort it, then drop it on a chart widget. It shows how the two are connected."
lang: en
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: /en/dashboards/how-to-add-your-first-chart/
video: "pBkGxhKw5p4"
start: 832
end: 1007
moments:
  - at: 832
    label: "Why do it the slow way once"
  - at: 858
    label: "Create and name the query"
  - at: 890
    label: "Measure, group and sort"
  - at: 929
    label: "Drag a chart widget"
  - at: 942
    label: "Drop the query on the widget"
  - at: 981
    label: "How it reacts to other widgets"
questions:
  - q: "Two charts must show the same numbers in different shapes. Do you build two queries?"
    a: "No. Create one query and use it in both widgets. There is less to load and only one place to change."
  - q: "Why should you name each query yourself?"
    a: "A real dashboard has dozens of them. A clear name tells you what a query does when you edit it, link it or write a binding."
snippets:
  - title: "Amount by opportunity, highest first"
    lang: saql
    code: |
      q = load "Opportunities";
      q = group q by 'Name';
      q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
      q = order q by 'sum_Amount' desc;
      q = limit q 100;
---
There is a faster way to add a chart, but do it in two parts once. You will understand every dashboard better after that.

**The query**

1. Click the canvas and create a query on your dataset.
2. Give it a name that says what it does, such as "Amount by opportunity".
3. Choose the sum of amount as the measure and the opportunity name as the group.
4. Sort it from high to low and press Done.

**The widget**

1. Drag a chart widget onto the canvas. It is empty.
2. Drag the query onto the widget. The bars appear.

Now select the widget and look at the settings of its query. They decide three things: whether global filters apply to it, whether it exchanges selections with other widgets, and whether a user can select one bar or several.

When a chart does not react as you expect, check them first.
