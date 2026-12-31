---
title: "Add a number widget and a polar gauge KPI"
nav: "Number and polar gauge"
description: "Finish the row of KPIs with a polar gauge and a number widget. Shorten long numbers and color the text red when the total is below a limit."
lang: en
section: designing-dashboards
number: 16
slug: gauge-and-number
icon: hash
permalink: /en/designing-dashboards/gauge-and-number/
video: "947dd51bXE4"
start: 1126
end: 1245
moments:
  - at: 1126
    label: "Add a polar gauge"
  - at: 1157
    label: "Add a number widget"
  - at: 1181
    label: "Sum of the external amount"
  - at: 1193
    label: "Title and short number"
  - at: 1206
    label: "Color the number with a rule"
questions:
  - q: "A number widget shows 1.2M but finance needs the exact figure. What can you do?"
    a: "Turn off the shortened format, or tell them to move the mouse over the number in view mode, which shows the exact value."
  - q: "How many KPIs do you put at the top of a dashboard?"
    a: "Only those that lead to a decision, usually three to five. More than that and people read none of them."
links:
  - title: "Trailhead: Build Powerful Dashboards Quickly"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
Two more indicators go next to the trend.

**Polar gauge**

1. Drag a chart, make it small and open its query.
2. Keep the count of rows without a group.
3. Choose the polar gauge from the suggested charts.

**Number**

1. Drag a number widget and click its center to build the query.
2. Use the sum of the external invoiced amount, a measure that came from a CSV file and not from Salesforce. Leave out the group.
3. Write a short title and turn on the shortened number format, so that a long figure becomes something like 1.2M.
4. In the conditional formatting add a rule: if the value is below one billion, make the text red.

A rule can color the background or the text. Text is calmer, and on a dark page it is usually enough.

Check the zeros when you type the limit. One billion has nine of them, and a limit that is ten times too small leaves everything looking fine.
