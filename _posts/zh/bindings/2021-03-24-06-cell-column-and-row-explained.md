---
title: 绑定中的 cell、column 和 row
description: 用一个选了三行的表格，看 cell、column 和 row 在 CRM Analytics 绑定中返回什么，以及各自取哪些行和字段。
lang: zh
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell、column 和 row
icon: table-properties
permalink: "/zh/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: 选了三行的表格
- at: 1538
  label: cell 返回什么
- at: 1570
  label: column 返回什么
- at: 1597
  label: row 返回什么
- at: 1648
  label: cell 配合 asObject
questions:
- q: row(Table_1.selection, [], []) 返回什么？
  a: 所有选中行及其所有列，作为列表的列表。索引空列表表示每一行。
- q: 在 cell(Table_1.selection, 0, "AccountId") 中，0 是什么意思？
  a: 第一个选中的行。计数从零开始，所以 2 是第三个选中的行。
snippets:
- title: Table_1 中选了三行
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: 数据选择函数
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
选择函数决定您从查询中取什么。想象一个选了三行的表格。

- `cell` 返回一个值。您给出行号和字段。行号从 0 开始。
- `column` 把所有选中行中某个字段的值作为列表返回。
- `row` 返回整行。您可以指定行号和字段。空列表表示全部。

即使只取一个字段，`row` 返回的也是包含列表的列表。JSON 中有些地方不接受这种形状，组件会显示错误。

最后再加一个决定形式的函数，例如对单元格用 `asString()`，对列表用 `asObject()`。在旧的回答里，您可能看到 `cell` 配合 `asObject()`。在这里它和 `cell` 配合 `asString()` 结果相同。

一个好的学习办法是在表格中选几行，比较三个函数的输出。
