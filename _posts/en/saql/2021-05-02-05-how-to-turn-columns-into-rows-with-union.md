---
title: "SAQL union: turn two columns into rows"
description: "Create one stream for each year with the same field names and put them together with union. The result has a year column that works on any chart."
lang: en
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: "Join rows with union"
icon: rows-3
permalink: /en/saql/how-to-turn-columns-into-rows-with-union/
video: "jBpda8PQX58"
start: 775
end: 1095
moments:
  - at: 775
    label: "How the query is built"
  - at: 804
    label: "Streams and the limit"
  - at: 846
    label: "First stream: last year"
  - at: 915
    label: "Run after every change"
  - at: 952
    label: "Second stream: this year"
  - at: 993
    label: "Put them together with union"
  - at: 1053
    label: "Back to a chart"
questions:
  - q: "What does union do in SAQL?"
    a: "It puts the rows of two or more streams under each other. The streams must have the same field names and structure."
  - q: "Which stream does a SAQL query show?"
    a: "The last one. The streams above it are only steps on the way, which helps when you test a query part by part."
  - q: "What is the difference between union and cogroup?"
    a: "Union adds rows under each other. Cogroup matches groups from two streams on a common field and puts their values side by side."
snippets:
  - title: "Two streams, one result"
    lang: saql
    code: |
      q = load "opportunities";
      a = filter q by 'CloseDate_Year' == "2018";
      b = filter q by 'CloseDate_Year' == "2019";
      result = group a by all, b by all;
      result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
      f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
      f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
      final = union f1, f2;
      final = limit final 2000;
links:
  - title: "SAQL guide: union"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
The query already returns one row with last year and this year. Now build one small stream for each year.

1. The first stream takes last year. It creates a text field for the year and a field for the amount.
2. The second stream does the same for this year, with exactly the same two field names.
3. `union` puts one under the other.
4. A limit at the end works on the final stream.

Text values go in double quotes. Field names go in single quotes. Mixing them up gives an error.

Run the query after each new line. SAQL shows only the last stream, so you see each part as you build it. In the video a wrong stream name in the limit line sends the old result back. Check this first when a change seems to do nothing.

Before you choose Done, switch from the table back to a chart type. Later changes to the filters must be made in the SAQL text.
