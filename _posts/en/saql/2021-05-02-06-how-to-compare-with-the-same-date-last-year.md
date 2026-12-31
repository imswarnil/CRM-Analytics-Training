---
title: "Year to date vs the same date last year in SAQL"
description: "Compare this year so far with the same days of last year. Let the designer write both date filters, then change one end date in SAQL."
lang: en
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: "Same date last year"
icon: calendar-check
permalink: /en/saql/how-to-compare-with-the-same-date-last-year/
video: "jBpda8PQX58"
start: 1095
end: 1270
moments:
  - at: 1095
    label: "The question behind the filter"
  - at: 1136
    label: "Two columns in a compare table"
  - at: 1165
    label: "This year so far"
  - at: 1181
    label: "Clone it for last year"
  - at: 1216
    label: "Change the end date in SAQL"
questions:
  - q: "Why is it misleading to compare year to date with the full previous year?"
    a: "The previous year has twelve months and this year has only some of them. Sales look like they are falling even when they are growing."
  - q: "How do you write last year up to the same day in SAQL?"
    a: "Use a range from \"1 year ago\" to \"current day - 1 year\". The first part means the start of the previous calendar year."
snippets:
  - title: "This year so far and the same days last year"
    lang: saql
    code: |
      q = load "opportunities";
      ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
      ty = group ty by all;
      ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
      ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
      ly = group ly by all;
      ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
      final = union ty, ly;
links:
  - title: "SAQL guide: time-based filtering"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"Are we ahead of last year?" is a fair question only if both sides cover the same number of days. The date filter can give you this year up to today, but the same part of last year needs one small change.

1. Start with the sum of amount in a compare table.
2. Filter the first column by close date, from the current year to today.
3. Clone it and set the filter of the copy to the previous year. This is only a pattern.
4. Give both columns clear names.
5. Open SAQL and look at the second date range. It runs from "1 year ago" to "1 year ago", which is the whole of last year.
6. Change the end to `current day - 1 year` and run the query.

Relative dates move by themselves, so the chart is still right tomorrow.

In these ranges "1 year ago" stands for the whole calendar year. With `current day - 1 year` you get the exact day.
