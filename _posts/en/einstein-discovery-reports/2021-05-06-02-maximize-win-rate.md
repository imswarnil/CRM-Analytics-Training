---
title: "Find what drives win rate in a Salesforce report"
nav: "Maximize the win rate"
description: "Create an analysis with a goal, read which columns matter most, and compare deal sizes and regions to see where the win rate goes up or down."
lang: en
section: einstein-discovery-reports
number: 2
slug: maximize-win-rate
icon: target
permalink: /en/einstein-discovery-reports/maximize-win-rate/
video: "TAsGCH0nJYM"
start: 123
end: 237
moments:
  - at: 123
    label: "Create a new analysis"
  - at: 131
    label: "Which columns can be a goal"
  - at: 144
    label: "Average win rate and top columns"
  - at: 169
    label: "Small deals do better"
  - at: 193
    label: "Compare regions"
questions:
  - q: "Which columns can you choose as the goal of a report analysis?"
    a: "A number, or a column with two values such as won and lost. You then choose to maximize or minimize it."
  - q: "Why should open opportunities be left out of a win rate analysis?"
    a: "They have no result yet. If they count as not won, the average is too low and the insights describe unfinished deals."
links:
  - title: "Trailhead: Discover New Report Insights"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
The occurrence analysis tells you what is common. To learn what leads to a win, create a second analysis.

1. Click the home icon in the panel and create a new analysis.
2. Choose the column, here won or lost, and maximize it.
3. Look at the overview. The average win rate in this report is 22.6%.
4. Check which columns have the strongest link with the result. Here it is opportunity amount.

Click amount to see the details. Small deals win more often. For deals under 5,000 dollars, the best results come when the sales stage takes about 11 to 16 days, and when the deal comes through telesales.

Then go back and choose region. Midwest is above the average and Southwest is far below. Click Southwest to see which other columns go with the weak result.

Before you run it, filter the report to closed deals. Also remove columns that already give the answer, such as stage. Otherwise the top insight only tells you that closed won deals are won.
