---
title: "Show two datasets on one chart with SAQL cogroup"
description: "Put the amount from opportunities and the number of cases on one chart. Load both datasets and match them by year and month with cogroup."
lang: en
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: "Two datasets, one chart"
icon: blend
permalink: /en/saql/how-to-show-two-datasets-on-one-chart/
video: "jBpda8PQX58"
start: 1430
end: 1727
moments:
  - at: 1430
    label: "Why one query needs two datasets"
  - at: 1480
    label: "What cogroup does"
  - at: 1537
    label: "Both datasets on the dashboard"
  - at: 1578
    label: "Opportunities by close month"
  - at: 1628
    label: "Cases by closed month"
  - at: 1669
    label: "Replace the text with the new query"
questions:
  - q: "What does cogroup do in SAQL?"
    a: "It groups two or more streams by a common field and then matches the groups. You can use measures from all of them in one result."
  - q: "How is cogroup different from a database join?"
    a: "A join matches row with row. Cogroup first groups each stream and then matches the groups, so you can project only the fields you grouped by, plus aggregates."
  - q: "Must the fields in a cogroup have the same name?"
    a: "No. They need the same data type and the same number of fields, but the names can be different."
snippets:
  - title: "Amount and cases by month"
    lang: saql
    code: |
      opps = load "opportunity";
      cases = load "case";
      q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
      q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
      q = order q by ('Year' asc, 'Month' asc);
      q = limit q 2000;
links:
  - title: "SAQL guide: cogroup"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Two charts on one dashboard can use two datasets without any code. One chart with measures from both needs SAQL.

The example shows the sum of opportunity amounts and the number of cases for each month.

1. Make a query on opportunities, grouped by close date, year and month.
2. Make a query on cases, grouped in the same way. Both datasets must be on the dashboard before a query can use them together.
3. Open the SAQL of one query and replace the text with the combined version.
4. Run it and choose a combo chart.

`cogroup` groups each dataset first and then matches the groups. You can show the fields you grouped by and any sum or count. A field that is not in the grouping is no longer available.

Check the names. The date on opportunities is `CloseDate`, and on cases it is `ClosedDate`. One letter decides if the query runs. The dataset name in `load` is the API name, not the label.
