---
title: "asEquality: bind a filter in a SAQL query"
description: "In a SAQL query, asEquality writes the whole filter condition: the field, the operator and the selected values. Learn how it handles one, many or none."
lang: en
section: bindings
number: 11
slug: how-to-filter-saql-with-asequality
nav: "Filter a SAQL query"
icon: funnel
permalink: /en/bindings/how-to-filter-saql-with-asequality/
video: "cTMxqvR6Txc"
start: 1173
end: 1330
moments:
  - at: 1173
    label: "A SAQL query looks different"
  - at: 1210
    label: "How SAQL writes a filter"
  - at: 1238
    label: "The field name is not in the query"
  - at: 1256
    label: "asEquality writes the condition"
  - at: 1288
    label: "Similar functions for groups and order"
questions:
  - q: "What does asEquality return for one value and for several values?"
    a: "For one value it writes field == value. For a list it uses the in operator with all the values."
  - q: "What does asEquality do when no row is selected?"
    a: "It writes a condition that accepts everything, so the query is not filtered. If a row is selected and its value is null, it filters on is null."
  - q: "Which function binds the group by of a SAQL query?"
    a: "asGrouping. It writes one field, or several fields between brackets, in the form SAQL needs."
snippets:
  - title: "Filter by every selected stage"
    lang: saql
    code: |
      q = load "opportunities";
      q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
      q = group q by 'Account.Name';
      q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
  - title: "What the filter becomes"
    lang: saql
    code: |
      q = filter q by StageName in ["Prospecting", "Closed Won"];
links:
  - title: "Filter interactions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
In SAQL a filter is a sentence: `filter q by` a field, an operator, and the values. The binding has to write that sentence, so `asObject` does not help here.

`asEquality("StageName")` does it for you. You give the field name as the argument. The function adds the operator and puts the values in the right form. That is why you see no field name in the query outside the binding, which looks strange the first time.

What it writes depends on the data:

- one value from `cell`: field equals value
- a list from `column`: field in the list
- no selection: a condition that lets every row through

Other parts of SAQL have a function of the same kind: `asGrouping`, `asOrder`, `asProjection`, `asRange` and `asDateRange`.

The argument is the field in the query you are filtering. It may have another name than the field in the source query, so check both names when you copy a binding.
