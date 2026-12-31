---
title: "asDateRange: bind a date range in SAQL"
description: "Give users their own date choices in a toggle and pass the start and end to a SAQL query with asDateRange, for ranges the date widget does not offer."
lang: en
section: bindings
number: 23
slug: how-to-bind-a-date-range
nav: "Date range"
icon: calendar-clock
permalink: /en/bindings/how-to-bind-a-date-range/
video: "_PUHjhqmH9I"
start: 1018
end: 1125
moments:
  - at: 1018
    label: "Mix date parts in a filter"
  - at: 1049
    label: "Show a date in a text widget"
  - at: 1079
    label: "A custom query with date ranges"
  - at: 1107
    label: "More examples to learn from"
questions:
  - q: "What does asDateRange need as input?"
    a: "A start and an end, in a list. They can be relative dates such as current year and current day, or fixed dates. If one is null, the range stays open on that side."
  - q: "What happens with asDateRange when the input is null?"
    a: "It writes a condition that accepts all dates, so the query is not filtered."
snippets:
  - title: "Choices with a start and an end"
    lang: json
    code: |
      "values": [
        { "display": "This year so far", "range": ["current year", "current day"] },
        { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
        { "display": "Up to today", "range": [null, "current day"] }
      ]
  - title: "The filter in the SAQL query"
    lang: saql
    code: |
      q = load "opportunities";
      q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
  - title: "Date range filters"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
The date widget covers most needs. Sometimes users want a few buttons with ranges of your own, such as "This year so far" and "Next 30 days".

Build it with a custom query and a SAQL query:

1. In the custom query, give each choice a label and a pair of values: the start and the end.
2. Show it as a toggle.
3. In the SAQL query, bind the filter with `asDateRange`. Its argument is the date, written with the year, month and day fields.

A range includes its first and its last day. Leave one side empty (`null`) for "everything up to today".

First check if the job belongs in the data. If you need the same buckets on several dashboards, create a field in the recipe. A normal filter then does the rest, and there is no binding to maintain.

To show a date group in a text widget, use `cell` with the full field name, tildes included, and `asString`.
