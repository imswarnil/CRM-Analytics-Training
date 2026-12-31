---
title: "SAQL timeseries: forecast the next six months"
description: "Forecast a measure from its history. Learn what length, seasonality and prediction interval mean, and why gaps in the dates are a problem."
lang: en
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: "Forecast"
icon: chart-spline
permalink: /en/saql/how-to-forecast-the-next-six-months/
video: "i0cy9wol9Oo"
start: 1093
end: 1312
moments:
  - at: 1093
    label: "Forecast in a compare table or SAQL"
  - at: 1150
    label: "What the function does"
  - at: 1178
    label: "length: how far ahead"
  - at: 1192
    label: "seasonality: a pattern that repeats"
  - at: 1230
    label: "Prediction interval"
  - at: 1267
    label: "Hide some of the history"
questions:
  - q: "What does seasonality=12 mean for monthly data?"
    a: "The pattern repeats every twelve months, so it is a yearly cycle. With quarters you would use 4. Zero means no seasonality."
  - q: "What does a prediction interval of 95 give you?"
    a: "Two extra columns, an upper and a lower bound around the forecast. A wide band tells you that the forecast is uncertain."
  - q: "How much history does a seasonal forecast need?"
    a: "At least two full cycles. For monthly data with a yearly pattern, that is 24 months."
snippets:
  - title: "Six months ahead with a 95% band"
    lang: saql
    code: |
      q = load "coffee_store";
      q = group q by ('Date_Year', 'Date_Month');
      q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
      q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
      q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
      q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
  - title: "SAQL guide: timeseries"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` studies the past values of a measure and continues the line. You can set it up in a compare table, so writing it by hand is rarely needed. It still helps to know the settings.

- **length**: how many periods to forecast. With monthly data, 6 means six months.
- **seasonality**: how many periods it takes for a pattern to repeat. Monthly data with a yearly pattern has 12. Use 0 for no pattern, or leave it out and let the function choose.
- **predictionInterval**: 80 or 95. It adds an upper and a lower bound.

The dates must have no gaps. If a month is missing, add it with `fill` first.

If the current month is not finished, set `ignoreLast` to true. Otherwise half a month looks like a sudden fall.

The function uses the full history. To show only recent months, filter after the forecast, not before.

The full forecast needs a CRM Analytics Growth or Plus license. Without one you get a single period.
