---
title: 绑定中的 cell、column 和 row
description: 看 cell、column 和 row 在 CRM Analytics 绑定中返回什么，何时用 asString 或 asObject，以及为何列表套列表会弄坏筛选器。
lang: zh
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell、column 和 row
icon: table-properties
permalink: "/zh/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString 和 asObject
- at: 1375
  label: row 是列表的列表
- at: 1406
  label: 匹配您替换的形状
- at: 1489
  label: 选了三行的表格
- at: 1528
  label: cell 返回什么
- at: 1567
  label: column 和 row 返回什么
questions:
- q: 什么时候用 asObject，什么时候用 asString？
  a: 查询期望列表或对象处（如筛选值或紧凑形式中的度量）用 asObject。期望文本处（如颜色或标签）用 asString。
- q: row(Table_1.selection, [], []) 返回什么？
  a: 所有选中行及其所有列，作为列表的列表。索引空列表表示每一行。
- q: 绑定末尾需要序列化函数吗？
  a: 需要。选择函数挑数据，最后的函数给出查询或组件属性期望的形式。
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
两个选择决定绑定是否奏效：取什么、什么形式。

**取什么**

- `cell` 返回一个值。
- `column` 把一个字段的值作为列表返回。
- 多行的 `row` 返回包含列表的列表。

**什么形式**

- `asString()` 把数据变成文本。文件中是文本处使用，如颜色。
- `asObject()` 原样传递数据。文件中是列表处使用，如分组或筛选值。

SAQL 查询有自己的一套，例如 `asEquality`、`asGrouping`、`asRange` 和 `asProjection`。

替换 JSON 某部分前，看现有内容并数方括号。筛选值有一对。如果绑定返回两对，组件显示错误。

一个好的学习办法是在表格中选几行，比较三个函数的输出。
