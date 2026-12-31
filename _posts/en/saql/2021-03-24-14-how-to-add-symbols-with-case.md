---
title: "Add symbols to a table with SAQL case"
description: "Use a case expression to put arrows or emoji next to the numbers in a values table, and coalesce to handle empty values before you compare them."
lang: en
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: "Symbols in a table"
icon: smile
permalink: /en/saql/how-to-add-symbols-with-case/
video: "i0cy9wol9Oo"
start: 948
end: 1093
moments:
  - at: 948
    label: "A table that is easier to scan"
  - at: 996
    label: "coalesce and case"
  - at: 1020
    label: "Build it on a values table"
  - at: 1048
    label: "The finished table"
questions:
  - q: "In which SAQL statement can you use case?"
    a: "In foreach. You cannot use it in filter, group or order. Create the field with case first, then use that field in the next statement."
  - q: "What does case return when no condition is true and there is no else?"
    a: "Null. Add an else, so that every row gets a value."
snippets:
  - title: "A size label with a symbol"
    lang: saql
    code: |
      q = load "opportunities";
      q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
      q = order q by 'Amount' desc;
      q = limit q 100;
links:
  - title: "SAQL guide: case"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
A long table of numbers is hard to scan. A small symbol beside the number shows at once where to look.

You do not need images. SAQL can write any character as text, arrows and emoji included:

1. Create a query and switch to a values table with the fields you need.
2. Open SAQL mode.
3. Add a field with `case`. Each `when` tests a condition and `then` gives the symbol.
4. End with `else` and `end`.
5. Run the query.

Empty numbers need attention. A null cannot be compared, so the row falls through to `else`. If an empty amount should count as zero, wrap it in `coalesce` first.

Add a word to the symbol, such as "High" or "Low". Color alone does not help people who cannot tell red from green, and the text also works in an exported file.

For plain colors by threshold, conditional formatting on the widget is quicker and needs no SAQL.
