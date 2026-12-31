---
title: 修复绑定筛选错误：column、row 和 asObject
description: 紧凑筛选器要一个简单列表。看为何 column 配 asObject 可行、row 报错，而 asString 悄悄不返回结果。
lang: zh
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: column 和 row 错误
icon: triangle-alert
permalink: "/zh/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column 配 asObject 可行
- at: 634
  label: 筛选器期望什么
- at: 663
  label: row 配 asObject 报错
- at: 707
  label: column 配 asString 找不到
- at: 796
  label: row 配 asString 找不到
questions:
- q: 紧凑查询中多个选中值的筛选器用哪个绑定？
  a: 用 column 配 asObject。它返回简单列表，正是 in 运算符期望的。
- q: 绑定不报错但图表总是空。可能哪里错？
  a: 列表大概用 asString 变成了文本。筛选器于是搜索带括号和引号的那段文本，什么也找不到。
- q: 绑定错误有哪两类？
  a: 验证错误来自错误语法，如未转义的引号。执行错误在运行时出现，例如缺列或数据形状错误。
snippets:
- title: 紧凑筛选器的好与坏
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: 交互错误
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
紧凑查询的筛选器接收一个值列表。练习仪表板在其上试四种组合。

- **column + asObject** 可行。选三行得到含三个 ID 的列表。
- **row + asObject** 一点击就报错。结果是列表套列表，多了一层方括号。
- **column + asString** 无错也无行。列表变成一段含括号和引号的文本，没有记录是这个 ID。
- **row + asString** 结局相同。

无声的情况最费时间，因为仪表板看起来健康。图表为空时打开 Show Details，看最终查询里的值。如果引号前有反斜杠，说明列表被变成了文本。

紧凑筛选器的规则很短：值用 `column`，形式用 `asObject`。
