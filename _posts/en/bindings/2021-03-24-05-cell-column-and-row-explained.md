---
title: "cell, column and row in bindings"
description: "See what cell, column and row return in a CRM Analytics binding, when to use asString or asObject, and why a list inside a list breaks a filter."
lang: en
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: "cell, column and row"
icon: table-properties
permalink: /en/bindings/cell-column-and-row-explained/
video: "vVw8j_tw7KQ"
start: 1258
end: 1656
moments:
  - at: 1258
    label: "asString and asObject"
  - at: 1375
    label: "A row is a list of lists"
  - at: 1406
    label: "Match the shape you replace"
  - at: 1489
    label: "A table with three selected rows"
  - at: 1528
    label: "What cell returns"
  - at: 1567
    label: "What column and row return"
questions:
  - q: "When do you use asObject and when asString?"
    a: "Use asObject where the query expects a list or an object, such as a filter value or a measure in compact form. Use asString where it expects text, such as a color or a label."
  - q: "What does row(Table_1.selection, [], []) return?"
    a: "All selected rows with all their columns, as a list of lists. An empty list of indices means every row."
  - q: "Do you need a serialization function at the end of a binding?"
    a: "Yes. The selection function picks the data, and the last function gives it the form that the query or widget property expects."
snippets:
  - title: "Three rows are selected in Table_1"
    lang: js
    code: |
      cell(Table_1.selection, 0, "AccountId")
      // "001A"

      column(Table_1.selection, ["AccountId"])
      // ["001A", "001B", "001C"]

      row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
      // [["001A", "100"], ["001C", "300"]]
links:
  - title: "Data selection functions"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Two choices decide whether a binding works: what you take, and what form it has.

**What you take**

- `cell` returns one value.
- `column` returns the values of one field as a list.
- `row` with several rows returns a list that contains lists.

**What form it has**

- `asString()` turns the data into text. Use it where the file has text, such as a color.
- `asObject()` passes the data on without changing it. Use it where the file has a list, such as groups or filter values.

SAQL queries have their own set, for example `asEquality`, `asGrouping`, `asRange` and `asProjection`.

Before you replace part of the JSON, look at what is there now and count the square brackets. A filter value has one pair. If your binding returns two, the widget shows an error.

A good way to learn is to select a few rows in a table and compare the output of all three functions.
