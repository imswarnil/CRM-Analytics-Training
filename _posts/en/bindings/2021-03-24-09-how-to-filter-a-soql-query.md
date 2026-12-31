---
title: "Filter a SOQL query with a binding"
description: "Pass the values selected in a dashboard to a live SOQL query. The join function builds the quoted list that the WHERE clause needs."
lang: en
section: bindings
number: 9
slug: how-to-filter-a-soql-query
nav: "Filter a SOQL query"
icon: plug-zap
permalink: /en/bindings/how-to-filter-a-soql-query/
video: "cTMxqvR6Txc"
start: 839
end: 1027
moments:
  - at: 839
    label: "Recognise the SOQL step"
  - at: 885
    label: "A WHERE clause with a binding"
  - at: 912
    label: "What the column function returns"
  - at: 928
    label: "join adds quotes and commas"
  - at: 966
    label: "Live data and dataset can differ"
questions:
  - q: "Why does column with asObject not work inside a SOQL query?"
    a: "The SOQL query is text and needs values in single quotes with commas between them. The join function builds that text from the list."
  - q: "A direct query shows fewer stages than the dataset chart next to it. Is that a bug?"
    a: "Not always. The direct query reads live records, and the dataset is as old as its last run. A stage may have changed since then."
snippets:
  - title: "A SOQL query that follows the selection"
    lang: json
    code: |
      "Live_Stages_1": {
        "type": "soql",
        "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
        "strings": [],
        "numbers": ["total"],
        "groups": ["StageName"],
        "selectMode": "single"
      }
  - title: "What join does"
    lang: js
    code: |
      join(["Prospecting", "Closed Won"], "','")
      // Prospecting','Closed Won
links:
  - title: "Data manipulation functions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
A direct query goes straight to Salesforce, so its text must be correct SOQL. A list from a binding is not. The values need single quotes and commas.

`join` does that work. It takes a list and puts a token between the items. With `','` as the token, three stages become one text with quotes between them. You type the first and the last quote yourself, around the binding.

1. `column` collects the selected stage names.
2. `join` puts the token between them.
3. `asString` writes the result into the query.

If nothing is selected, the query has no useful value. Make the source a required selection, or add a default.

In the example, three stages are selected and only two come back. The dataset was older than the live records. Tell your users which charts are live, or they will report a mistake.

There is also a newer function, `asSQLWhere`, which can write a complete condition for SOQL.
