---
title: "Einstein Discovery for Reports: use the Analyze button"
nav: "Analyze a report"
description: "Click Analyze on a Salesforce report to see which values appear more or less often than expected, then search and filter the insights."
lang: en
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: /en/analyze-reports/how-to-use-the-analyze-button/
video: "TAsGCH0nJYM"
start: 4
end: 123
moments:
  - at: 4
    label: "What it was called before"
  - at: 28
    label: "The Analyze button"
  - at: 42
    label: "The occurrence analysis"
  - at: 79
    label: "Search for a value"
  - at: 106
    label: "Show only negative insights"
questions:
  - q: "What do you need before the Analyze button works on a report?"
    a: "A CRM Analytics Plus license, the \"Can Run Einstein Discovery for Reports\" permission, and a tabular or summary report with at least 2 columns and 50 rows."
  - q: "Do you need a dataset to use Einstein Discovery for Reports?"
    a: "No. It works on the rows of the report itself, so you do not need to sync data or build a recipe first."
  - q: "What are the size limits for a report you analyze?"
    a: "Up to 50 columns and 500,000 rows. Leave out ID columns and columns with more than 100 different values."
links:
  - title: "Trailhead: Discover New Report Insights"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
You do not need a dataset to get insights. Einstein Discovery for Reports, once called Einstein Data Insights, works on a normal Salesforce report.

1. Open the report and click **Analyze**.
2. The first time, it starts an occurrence analysis by itself.
3. Read the insights in the panel.

An occurrence analysis counts rows. It tells you which values appear more or less often than you would expect. In the example, car accessories is the most common supplies group. It is also more common among won deals and in the Mid-Atlantic region.

To find what you need, type a column or value in the search box, or use the filter for positive and negative insights. In this analysis, negative does not mean bad. It means that the value appears less often than the others.

If the button is missing, check the license and the permission first. Then check the report type: it must be tabular or summary, with at least 50 rows.
