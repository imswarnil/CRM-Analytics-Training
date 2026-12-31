---
title: "Turn columns into rows: prepare the query"
description: "Last year and this year sit in two columns, so you cannot group by year. Build both in a compare table to get clean SAQL, ready to turn into rows."
lang: en
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: "Two years, two columns"
icon: columns-2
permalink: /en/saql/how-to-prepare-columns-for-rows/
video: "jBpda8PQX58"
start: 341
end: 667
moments:
  - at: 341
    label: "Two measures, no year field"
  - at: 404
    label: "The shape we want"
  - at: 431
    label: "An example in a spreadsheet"
  - at: 537
    label: "Start the query in a compare table"
  - at: 591
    label: "Filters and a cloned column"
  - at: 639
    label: "Name the columns"
questions:
  - q: "Why would you turn columns into rows in a query?"
    a: "When each period is its own column, there is no field for the period. You cannot group, color or filter by it until the periods are values in one column."
  - q: "Why give clear names to compare table columns before you open SAQL?"
    a: "The names become the aliases in the query. Last_Year is much easier to follow than A or B when you edit the text."
snippets:
  - title: "The two shapes"
    lang: text
    code: |
      now:   Type       2018   2019
             Customer   5000   10000

      goal:  Type       Year   Amount
             Customer   2018   5000
             Customer   2019   10000
---
A compare table can show last year and this year next to each other. They are two separate measures, though, and nothing in the table says "year". You cannot put the year on an axis.

The aim is another shape: one column for the year, one for the amount, and a row for each year. In spreadsheets this is called transposing or unpivoting.

First let the compare table write the base:

1. Create a query with the sum of amount and no grouping.
2. Switch to a compare table.
3. Add column filters: account type, opportunity type, and close date in the previous year.
4. Clone the column and change only the date filter to the current year.
5. Rename the columns to last year and current year.

Do the renaming before you open SAQL. The names go into the query, and you will need them in the next steps. With letters such as A and B, it is easy to use the wrong one.
