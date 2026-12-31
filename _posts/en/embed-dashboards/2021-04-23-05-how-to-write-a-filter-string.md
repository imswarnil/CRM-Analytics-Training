---
title: "Embedded dashboard filter string syntax"
description: "Write the filter string for an embedded CRM Analytics dashboard by hand: dataset name, fields, operator and record value, for one or several datasets."
lang: en
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: "Filter string syntax"
icon: braces
permalink: /en/embed-dashboards/how-to-write-a-filter-string/
video: "keuwXKOcp1g"
start: 643
end: 782
moments:
  - at: 643
    label: "Recap: place, filter, repeat"
  - at: 671
    label: "Record page or separate tab"
  - at: 708
    label: "The manual syntax"
  - at: 727
    label: "Quotes in Lightning and Classic"
  - at: 750
    label: "Add a second dataset"
questions:
  - q: "What parts does a filter string for an embedded dashboard need?"
    a: "The dataset API name, the field in that dataset, an operator, and the value from the record, such as $Id. Each dataset has its own entry in the datasets object."
  - q: "What is the difference between a filter and a selection in the string?"
    a: "A filter removes all other rows, so the user sees only that data. A selection highlights the value on a dashboard that still holds all the data, so the user can change it."
snippets:
  - title: "One dataset, Lightning page"
    lang: text
    code: |
      {'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}
  - title: "Two datasets, Lightning page"
    lang: text
    code: |
      {'datasets': {
        'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
        'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
      }}
---
First the recap: put the component on the page, choose the dashboard, and add one filter for each dataset. You can also give a dashboard its own tab in an app, but then there is no record to filter by.

The filter builder is enough most of the time. You need the **filter string** when the builder cannot express what you want. It has four parts:

1. the API name of the dataset
2. the field in that dataset
3. the operator
4. the value from the record, written with a dollar sign, such as `$Id`

For more datasets, add a comma after the closing square bracket of the first and write the next one the same way, inside the same curly brackets.

The mistake is nearly always a small one: a missing bracket, a label used in place of an API name, or the wrong quotes. The video uses single quotes in Lightning and double quotes in Classic. Build it with one dataset, test it, then add the next.
