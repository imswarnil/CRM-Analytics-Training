---
title: "Build a trend micro chart with a predictive line"
nav: "Trend with projection"
description: "Make a small timeline of won deals by month, strip it down to the line, and use the predictive line to separate past results from future dates."
lang: en
section: dashboards
number: 15
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: /en/dashboards/how-to-build-a-trend-micro-chart/
video: "947dd51bXE4"
start: 897
end: 1126
moments:
  - at: 897
    label: "Small charts at the top"
  - at: 924
    label: "Shift moves other widgets away"
  - at: 949
    label: "Group by year and month"
  - at: 974
    label: "Keep only won opportunities"
  - at: 989
    label: "Choose the timeline chart"
  - at: 1018
    label: "Remove axes and titles"
  - at: 1042
    label: "Add the predictive line"
questions:
  - q: "Does the predictive line in a timeline chart calculate a forecast?"
    a: "No. It only marks the date from which values are drawn as future. To calculate a forecast, use the timeseries statement in SAQL."
  - q: "What belongs in a micro chart?"
    a: "One measure and its direction. Leave out axes, legends and grid lines, and link to a dashboard with the details."
snippets:
  - title: "Won opportunities by month"
    lang: saql
    code: |
      q = load "Opportunities";
      q = filter q by 'IsWon' == "true";
      q = group q by ('CloseDate_Year', 'CloseDate_Month');
      q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
      q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
  - title: "Salesforce Developers: timeseries in SAQL"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
A micro chart is a small picture of a direction.

1. Drag a chart to the top of the page. If the space is taken, hold **Shift** while you drag and the other widgets move aside.
2. Count the rows and group them by the close date, by year and month.
3. Filter to won opportunities.
4. Choose the timeline chart. It treats the group as real dates, so the months are shown properly.
5. Press Done. Then remove the axis titles and everything on the y-axis.

**The predictive line** is in the x-axis settings. It takes a date, today by default, and draws the values after it in a different way. Nothing is calculated here. The chart only shows that later points are not final yet, for example deals with a close date in the future.

If you turn it on and see no change, the date is outside your data. In the video the data is old, so the date is moved back.
