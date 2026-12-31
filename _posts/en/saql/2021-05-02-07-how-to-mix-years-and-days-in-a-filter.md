---
title: "Mix years and days in a date filter"
description: "The relative date filter uses one unit for both ends. Edit it in the dashboard JSON to go from the start of a year to a number of days from today."
lang: en
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: "Mix date units"
icon: calendar-cog
permalink: /en/saql/how-to-mix-years-and-days-in-a-filter/
video: "jBpda8PQX58"
start: 1270
end: 1430
moments:
  - at: 1270
    label: "What the date filter offers"
  - at: 1310
    label: "A range it cannot make"
  - at: 1340
    label: "Create a similar filter"
  - at: 1356
    label: "Change the numbers in the JSON"
  - at: 1398
    label: "Test with your own dates"
questions:
  - q: "In a relative date filter, what do [\"year\", 0] and [\"day\", -30] mean?"
    a: "The first is the current year and the second is the day 30 days ago. Zero is the current period, a minus sign goes back and a plus goes forward."
  - q: "Is editing the JSON the only way to mix date units?"
    a: "No. In SAQL you can write a range from \"current year\" to \"30 days ago\". The JSON change keeps the query in compact form."
snippets:
  - title: "The two pairs in the JSON filter"
    lang: text
    code: |
      ["year", 0], ["day", 0]      start of this year until today
      ["year", 0], ["day", -30]    start of this year until 30 days ago
      ["quarter", -1], ["day", 0]  start of last quarter until today
  - title: "The same range in SAQL"
    lang: saql
    code: |
      q = load "opportunities";
      q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
  - title: "SAQL guide: time-based filtering"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
With relative dates in the filter window, both ends normally use the same unit: year to year, quarter to quarter. The one exception is a range that ends today. You cannot choose "from the start of this year until 30 days ago".

You can still get it without rewriting the query:

1. Create a query and choose the closest filter, the current year to date.
2. Give the query a name that you can find again.
3. Open the dashboard JSON and search for the name.
4. In the filter you see two pairs, each with a unit and a number. Zero means the current one.
5. Change the second number to -30, or change the unit to quarter or month.
6. Choose Done and check the chart.

An empty chart does not always mean a mistake. The data in a practice org can be old, and then no record falls into the range. Try a wider range before you search for an error.
