---
title: "When do you need SAQL in CRM Analytics?"
description: "SAQL is the query language behind every CRM Analytics chart. Build as much as you can in a compare table first and write SAQL only for what is left."
lang: en
section: saql
number: 1
slug: when-to-write
nav: "When to write SAQL"
icon: lightbulb
permalink: /en/saql/when-to-write/
video: "jBpda8PQX58"
start: 3
end: 157
moments:
  - at: 3
    label: "What SAQL is"
  - at: 28
    label: "Look at the compare table first"
  - at: 70
    label: "Running total, rank and change"
  - at: 125
    label: "Where the query runs"
  - at: 155
    label: "What the letters stand for"
questions:
  - q: "What do you try before you write SAQL?"
    a: "First a normal chart, then a compare table with its formulas and column filters. If the value belongs to single rows and many dashboards need it, build it in the recipe."
  - q: "Where does a SAQL query run?"
    a: "In the CRM Analytics query engine, when the lens or dashboard asks for data. It does not change the dataset."
snippets:
  - title: "What a simple bar chart is in SAQL"
    lang: saql
    code: |
      q = load "opportunities";
      q = group q by 'StageName';
      q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
      q = order q by 'sum_Amount' desc;
      q = limit q 2000;
links:
  - title: "SAQL guide: write your first query"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL is short for Salesforce Analytics Query Language. Every chart you build by clicking becomes SAQL in the background. Writing it yourself means that you change that text.

Go step by step before you write any:

1. Can a normal chart answer the question?
2. If not, can a **compare table**? It has running totals, ranks, change from the period before, sliding windows and a separate filter for each column.
3. Should the value be a field in the dataset, made in a recipe?
4. If the answer is still no, use SAQL.

Even then, start in the compare table. Build the columns and filters you can, and open the SAQL view after that. You get correct field names and date filters for free, and you only change the last part.

A query runs again each time someone opens or filters the dashboard. A heavy calculation that is the same for everybody is better done once, during the data load.
