---
title: "Period over period change"
description: "Calculate the change from month to month in a compare table: edit a cloned column, pick the Period Over Period function and show it as a percentage."
lang: en
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: "Period over period"
icon: percent
permalink: /en/compare-tables/how-to-show-change-between-periods/
video: "N9PnO2TVC1o"
start: 159
end: 311
moments:
  - at: 159
    label: "Edit the cloned column"
  - at: 171
    label: "Simple formulas use capital letters"
  - at: 185
    label: "Functions for numbers, dates and text"
  - at: 223
    label: "The ready-made window functions"
  - at: 249
    label: "Choose period over period"
  - at: 262
    label: "Which number format wins"
questions:
  - q: "What does a window function do in SAQL?"
    a: "It calculates across the rows of a grouped result, such as a running total, a rank or a change from the row before. It uses the over clause with a row range, a partition and an order."
  - q: "Why is the first row of a period over period column empty?"
    a: "There is no earlier row to compare with, so the result is null. Hide it, or replace it with coalesce if a zero is really correct."
  - q: "You change a number format on the dataset field but the compare table ignores it. Why?"
    a: "A format set in the compare table column wins over the format of the dataset field. Change it in the column itself."
snippets:
  - title: "Month over month change in SAQL"
    lang: saql
    code: |
      q = load "Opportunities";
      q = group q by ('CloseDate_Year', 'CloseDate_Month');
      q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
      q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
      q = limit q 2000;
  - title: "Simple column formulas"
    lang: text
    code: |
      A/B
      A-B
      (A-B)/B
---
You have the sum of amount by month in column A and a clone in column B. Now turn the clone into the change from the month before.

1. Open the menu of the cloned column and choose **Edit this Column**.
2. Give it a name.
3. Open the f(x) list and choose **Period Over Period**.
4. Pick the measure, month over month, and percentage change.
5. Choose a percent format and apply.

The same panel accepts plain formulas with column letters, such as A/B or A-B. The letters must be capitals. It also has functions for numbers, dates and text, and other ready-made ones: running total, rank in a group, percentage of a group and a sliding window.

The format you set here wins over the format saved with the dataset field, so change it here if it looks wrong.

The first month shows no value. That is correct, because no month comes before it.
