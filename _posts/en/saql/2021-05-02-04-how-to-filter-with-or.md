---
title: "Change AND to OR in a SAQL filter"
description: "Filters added in the designer must all be true. Switch to SAQL, put two conditions in brackets and write or between them, then go back to the chart."
lang: en
section: saql
number: 4
slug: how-to-filter-with-or
nav: "Filter with OR"
icon: split
permalink: /en/saql/how-to-filter-with-or/
video: "jBpda8PQX58"
start: 667
end: 775
moments:
  - at: 667
    label: "Filters are joined with and"
  - at: 694
    label: "Open the SAQL mode"
  - at: 733
    label: "Add brackets and or"
  - at: 761
    label: "Go back to the chart"
questions:
  - q: "What is the SAQL symbol for or?"
    a: "Two vertical bars. You can also write the word or. For and, use two ampersands or the word and."
  - q: "Why do you put brackets around the two sides of an or?"
    a: "Without them, a condition joined with and can belong to only one side. The brackets make sure that the date filter, for example, applies to both."
snippets:
  - title: "Customers or new business, this year"
    lang: saql
    code: |
      q = load "opportunities";
      q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
      q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
      q = group q by all;
      q = foreach q generate sum('Amount') as 'sum_Amount';
---
In the designer, all filters of a query are combined with "and". A user may ask for something else: accounts that are customers, **or** deals that are new business.

This is one of the smallest useful SAQL changes:

1. Build the chart with all its filters by clicking.
2. Switch to SAQL mode.
3. Find the filter line. Put the two conditions in brackets.
4. Change the word between them to `or`, or use `||`.
5. Run the query and go back to the chart.

If the query has two columns with their own filters, change both. If you forget one, the columns count different things and nobody notices.

Keep the date filter outside the brackets. It must be true in every case.

If both conditions are about the same field, you do not need any of this. A normal filter with several values already means "one of these".
