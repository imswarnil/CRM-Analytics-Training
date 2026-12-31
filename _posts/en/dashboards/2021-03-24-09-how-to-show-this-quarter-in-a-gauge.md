---
title: "Show this quarter's amount in a gauge chart"
nav: "Current quarter gauge"
description: "Filter one query to the current quarter with a relative date, show the total as a gauge, and learn three ways to open a query for editing."
lang: en
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: /en/dashboards/how-to-show-this-quarter-in-a-gauge/
video: "pBkGxhKw5p4"
start: 1406
end: 1549
moments:
  - at: 1406
    label: "A total for the current quarter"
  - at: 1435
    label: "Sum of amount without a group"
  - at: 1447
    label: "Date filter options"
  - at: 1476
    label: "Pick the current quarter"
  - at: 1489
    label: "Three ways to edit a query"
  - at: 1520
    label: "Switch to a gauge"
questions:
  - q: "What is the difference between an absolute and a relative date filter?"
    a: "An absolute filter has fixed dates and has to be changed by hand. A relative one, such as current quarter, moves forward with the calendar."
  - q: "When is a gauge better than a plain number?"
    a: "When there is a target or a range to compare with. Without one, a number widget says the same in less space."
snippets:
  - title: "Total amount for the current quarter"
    lang: saql
    code: |
      q = load "Opportunities";
      q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
      q = group q by all;
      q = foreach q generate sum('Amount') as 'sum_Amount';
---
Managers often ask for one number first: how much is in this quarter?

1. Add a chart widget and open its query. Call it "Current quarter amount".
2. Use the sum of amount and remove the group, so that one total is left.
3. Add a filter on the close date and choose **current quarter** from the list.
4. Press Done.

The date filter has several kinds. Ready-made periods and relative dates move with the calendar. Absolute dates stay where they are.

A single bar is a poor way to show a total. Open the query again, look at the suggested charts and choose the gauge. Add a title and the dark theme.

There are three ways back into a query: double-click the widget, use its edit option, or find the query in the list on the canvas.

If the result is empty, look at your data before the filter. Practice datasets are often years old and have no deal in the current quarter.
