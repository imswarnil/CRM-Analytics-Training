---
title: "Query types: aggregateflex, saql, soql"
description: "The query type decides how you write a binding. Learn to recognise aggregateflex, grain, saql, staticflex and soql steps in the dashboard JSON."
lang: en
section: bindings
number: 2
slug: query-types-explained
nav: "Query types"
icon: layers
permalink: /en/bindings/query-types-explained/
video: "vVw8j_tw7KQ"
start: 371
end: 764
moments:
  - at: 371
    label: "Aggregate flex, the compact form"
  - at: 444
    label: "Grain, the old values table"
  - at: 469
    label: "SAQL queries"
  - at: 519
    label: "Custom queries with your own values"
  - at: 574
    label: "Direct queries and Apex"
  - at: 674
    label: "Example: read the logged-in user"
questions:
  - q: "What is a compact-form query?"
    a: "It is a query stored as separate JSON properties, such as measures, groups and filters. You get it when you build a chart by clicking, and its usual type is aggregateflex."
  - q: "When would you use an Apex step?"
    a: "When neither a dataset nor SOQL can give the data, for example when you must call another API or run complex logic. It needs an Apex REST class and a developer to look after it."
  - q: "Does a soql step take part in faceting?"
    a: "No. Its results can still filter other queries, but you have to write that binding yourself."
snippets:
  - title: "The same question in compact form"
    lang: json
    code: |
      "Amount_by_Stage_1": {
        "type": "aggregateflex",
        "query": {
          "measures": [["sum", "Amount"]],
          "groups": ["StageName"]
        }
      }
  - title: "And as SAQL"
    lang: saql
    code: |
      q = load "opportunities";
      q = group q by 'StageName';
      q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
      q = limit q 2000;
---
Before you bind a query, look at its type in the JSON. The type tells you what shape the value must have.

- **aggregateflex** is what you get by clicking. Measures, groups and filters are separate properties. People call it the compact form.
- **grain** is the older type for tables of single rows. You still meet it in old dashboards.
- **saql** holds the whole query as one line of text.
- **staticflex** is a custom query. You type the values yourself, often for a toggle. It was called a static step before.
- **soql** reads Salesforce objects directly, with the access of the person who is looking.
- **apex** calls your own Apex class.

The last example asks the User object for one record, the person who is logged in. A binding can then show that name.

If you copy a binding from a compact query into a SAQL query, it will often fail, because one expects lists and the other expects text.
