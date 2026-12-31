---
title: "What is a compare table?"
description: "A compare table lets you build new measures in the dashboard, like formulas in Excel. Switch to it, clone a column and filter one column alone."
lang: en
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: "Start a table"
icon: columns-3
permalink: /en/compare-tables/what-is-a-compare-table/
video: "N9PnO2TVC1o"
start: 4
end: 159
moments:
  - at: 4
    label: "What it is for"
  - at: 41
    label: "Example: change from month to month"
  - at: 69
    label: "Start with amount by month"
  - at: 96
    label: "Switch to compare table mode"
  - at: 121
    label: "Clone a column or filter only one"
questions:
  - q: "When do you use a compare table instead of a recipe?"
    a: "Use it when the result depends on the grouping or on what the user selects, such as a ratio or a change by month. Row-level values that many dashboards need belong in the recipe."
  - q: "How do you show this year's and last year's sales side by side?"
    a: "In a compare table, clone the amount column. Then add a column filter for this year on the first and for last year on the second, and subtract them in a third column."
---
Sometimes a dashboard needs a number that is not in the dataset, and you cannot change the data. A **compare table** lets you calculate it in the query, much like a formula in a spreadsheet.

The example is the change in closed amounts from month to month. Start with the plain parts:

1. Create a query on the dataset.
2. Choose the sum of amount as the measure.
3. Group by close date, year and month.

The normal measure menu offers only sums, averages and other basic functions. Open table mode and choose **Compare Table**. The menu on each column now has more options.

Two of them matter most. **Clone** copies the column, so you can change the copy and keep the original. **Add a filter** limits only that one column, so this year and last year can stand next to each other in the same table.

Clone first, then edit the clone. If you edit the only column you have, you lose the number you wanted to compare with.
