---
title: "SAQL cogroup: inner, left, right or full?"
description: "Some months have deals but no cases, others only cases. Choose the right cogroup type, and use coalesce so that no month loses its name or value."
lang: en
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: "Left, right or full"
icon: git-compare
permalink: /en/saql/inner-left-right-or-full-cogroup/
video: "jBpda8PQX58"
start: 1727
end: 2008
moments:
  - at: 1727
    label: "Match on year and month"
  - at: 1754
    label: "An example with missing months"
  - at: 1793
    label: "full keeps every month"
  - at: 1824
    label: "The dates you project decide"
  - at: 1884
    label: "Run it and use a combo chart"
  - at: 1946
    label: "Two charts can be enough"
questions:
  - q: "What do you get from a cogroup without left, right or full?"
    a: "An inner cogroup. Only groups that exist in both streams stay, and the others are dropped."
  - q: "After a full cogroup, some rows have no month. Why?"
    a: "You projected the month from one stream, and these groups exist only in the other. Use coalesce to take the month from whichever stream has it."
snippets:
  - title: "Keep every month from both sides"
    lang: saql
    code: |
      opps = load "opportunity";
      cases = load "case";
      q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
      q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
      q = order q by ('Year' asc, 'Month' asc);
links:
  - title: "SAQL guide: cogroup"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
The two datasets rarely have the same months. Think of deals in January to April and cases in March to June. The word after the first field decides what you keep:

- nothing: only March and April, the months both have
- **left**: all months of the first dataset
- **right**: all months of the second dataset
- **full**: all six months

Then comes a second choice that people forget: which date you show. The example uses `full` but takes the month only from opportunities. The months with nothing but cases then have no date of their own. If you want all six on the axis, take the month from either side with `coalesce`.

A missing sum is null. If zero is the honest answer, use `coalesce` there too.

Do you need one chart at all? Two charts, one above the other, tell the same story, need no SAQL, and each can have its own filters.
