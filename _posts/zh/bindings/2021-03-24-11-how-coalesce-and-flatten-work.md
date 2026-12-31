---
title: 绑定中的 coalesce 和 flatten
description: 用 coalesce 在无选择时回退到查询结果，用 flatten 把 row 返回的列表的列表变成筛选器可用的简单列表。
lang: zh
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce 和 flatten
icon: combine
permalink: "/zh/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce 用结果作后备
- at: 1077
  label: 空的部分如何被替换
- at: 1096
  label: flatten 配 row
- at: 1133
  label: 用 column 得到同样结果
questions:
- q: coalesce 能用查询结果作默认值吗？
  a: 能。第一个放选择，第二个放来自 .result 的值。仪表板在任何点击前就显示合理的记录。
- q: 对简单列表用 flatten 会怎样？
  a: 会报错。该函数只接受列表的列表。
snippets:
- title: 选择项，否则结果的第一行
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: 去掉一层方括号
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: 数据操作函数
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
两个辅助函数在值进入查询前修整它们。

**coalesce** 返回第一个非空值。第二个值不必是固定文本。示例中它来自同一查询，但从 `.result` 而非 `.selection` 取。点击前图表显示表格第三行。点击后显示用户选的行。可以用同样思路在页面打开时显示最大的客户。

**flatten** 去掉一层方括号。`row` 返回列表的列表，筛选器不接受。`flatten` 后是简单列表，筛选器可用。

单个字段时 `column` 直接给出简单列表，更易读。只有确实需要把多行多列的值放进一个列表时才用 `flatten`。

顺序重要：选数据、修整，再用 `asObject` 或 `asString` 格式化。
