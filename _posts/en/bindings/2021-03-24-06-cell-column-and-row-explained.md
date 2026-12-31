---
title: cell, column and row in bindings
description: See what cell, column and row return in a CRM Analytics binding, using a table with three selected rows, and which rows and fields each one takes.
lang: en
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column and row
icon: table-properties
permalink: "/en/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: A table with three selected rows
- at: 1538
  label: What cell returns
- at: 1570
  label: What column returns
- at: 1597
  label: What row returns
- at: 1648
  label: cell with asObject
questions:
- q: What does row(Table_1.selection, [], []) return?
  a: All selected rows with all their columns, as a list of lists. An empty list of indices means every row.
- q: In cell(Table_1.selection, 0, "AccountId"), what does 0 mean?
  a: The first selected row. Counting starts at zero, so 2 is the third selected row.
snippets:
- title: Three rows are selected in Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Data selection functions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
A selection function decides what you take from a query. Picture a table where three rows are selected.

- `cell` returns one value. You give a row number and a field. Row numbers start at 0.
- `column` returns the values of one field from all selected rows, as a list.
- `row` returns whole rows. You can name row numbers and fields. An empty list means all of them.

`row` returns a list that contains lists, even when you take one field. Some places in the JSON do not accept that shape, and the widget shows an error.

At the end you add a function for the form, such as `asString()` for a cell or `asObject()` for a list. In old answers you may see `cell` with `asObject()`. It gives the same result as `cell` with `asString()` here.

A good way to learn is to select a few rows in a table and compare the output of all three functions.
