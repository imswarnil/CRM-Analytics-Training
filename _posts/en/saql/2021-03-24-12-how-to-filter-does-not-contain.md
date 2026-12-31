---
title: "SAQL filter: does not contain"
description: "In the video the filter menu has contains but no opposite. Set contains, open SAQL and put an exclamation mark before the condition to turn it around."
lang: en
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: "Does not contain"
icon: ban
permalink: /en/saql/how-to-filter-does-not-contain/
video: "i0cy9wol9Oo"
start: 522
end: 665
moments:
  - at: 522
    label: "The filter that is missing"
  - at: 575
    label: "Start with contains"
  - at: 601
    label: "Turn it around in SAQL"
  - at: 627
    label: "Null filters for measures"
questions:
  - q: "How do you exclude all stages that contain \"Closed\" in SAQL?"
    a: "Put an exclamation mark before the condition in brackets: !('StageName' matches \"Closed\")."
  - q: "Is the matches operator sensitive to capital letters?"
    a: "No. It finds the text anywhere in the value, whatever the capitals. It does not support wildcards or a search for a single character."
snippets:
  - title: "Everything except the matches"
    lang: saql
    code: |
      q = load "accounts";
      q = filter q by !('Industry' matches "en");
      q = group q by 'Industry';
      q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
  - title: "SAQL guide: comparison operators"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
You want every industry except those with "en" in the name. The filter menu in the video has equals, does not equal and contains. It has no "does not contain".

Let the menu do most of the work:

1. Add a filter on industry with **contains** and your text.
2. Look at the result first. You should see only what you want to remove, here Energy and Engineering.
3. Switch to SAQL mode. The filter uses the word `matches`.
4. Put the condition in brackets and an exclamation mark before it.
5. Run the query and go back to the chart.

Step 2 is worth the time. Short texts match more than you expect. "en" is also part of "Entertainment" and "Government". If you turn the filter around without looking, you remove rows that nobody will miss until later.

For numbers you do not need SAQL. The filter menu already has "is null" and "is not null".
