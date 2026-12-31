---
title: "SAQL query structure: load, group, foreach, limit"
description: "Read a SAQL query line by line: load the dataset, filter early, group, build the columns with foreach, then sort, skip and limit the rows."
lang: en
section: saql
number: 2
slug: how-to-read-a-query
nav: "Read a query"
icon: list-ordered
permalink: /en/saql/how-to-read-a-query/
video: "jBpda8PQX58"
start: 157
end: 341
moments:
  - at: 157
    label: "When SAQL makes sense"
  - at: 181
    label: "load: choose the dataset"
  - at: 211
    label: "group: from many rows to few"
  - at: 225
    label: "foreach: one line for each group"
  - at: 240
    label: "Filter before or after"
  - at: 267
    label: "offset: skip rows"
  - at: 311
    label: "Where to find the query"
questions:
  - q: "What does a foreach statement do?"
    a: "It defines the columns of the result. For each row or group it creates the fields you list, with a name after as. This step is called the projection."
  - q: "What is the difference between a filter before and after foreach?"
    a: "Before foreach, it removes dataset rows before the calculation, which is also faster. After foreach, it removes finished rows and can use calculated columns such as a sum."
  - q: "How many rows does a SAQL query return without a limit statement?"
    a: "Up to 10,000. Queries made in the designer normally have a limit of 2,000 in the text."
snippets:
  - title: "All the usual parts in order"
    lang: saql
    code: |
      q = load "opportunities";
      q = filter q by 'Account.Type' == "Customer";
      q = group q by 'Owner.Name';
      q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
      q = filter q by 'sum_Amount' > 1000000;
      q = order q by 'sum_Amount' desc;
      q = limit q 100;
links:
  - title: "SAQL guide: write your first query"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
Read a SAQL query from top to bottom. Each line takes a set of rows, changes it and gives it a name. That name is often `q` on every line, but it can be anything.

1. **load** opens the dataset.
2. **filter** keeps the rows you need. Do this early, because fewer rows make every later step faster.
3. **group** puts rows together, for example one group for each division.
4. **foreach** builds the output: one row for each group, with the columns you name.
5. **order** sorts.
6. **offset** skips rows. You rarely need it, but it is handy for "everything after the top ten".
7. **limit** stops after a number of rows.

A filter can also come after `foreach`. Then it works on finished results, for example only divisions above one million.

To see this in your own org, build any chart and switch the lens to SAQL mode. Change one thing on the chart and check which line changed.
