---
title: 绑定图表的度量和排序
description: 自定义查询用两列保存度量：函数和字段。用 row 绑定两者，再把排序名作为文本绑定，让整个图表改变。
lang: zh
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: 度量和排序
icon: arrow-down-narrow-wide
permalink: "/zh/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: 度量仍固定
- at: 1208
  label: 度量用 row
- at: 1252
  label: 函数和字段
- at: 1310
  label: 选择、对象、复制
- at: 1353
  label: 把排序绑为文本
- at: 1469
  label: 测试完整切换
questions:
- q: 为什么 row 对度量可行，对筛选器不行？
  a: measures 属性是列表的列表，row 正好返回它。筛选器要一个简单列表。
- q: 绑定度量后图表只对一个选项失败。看哪里？
  a: 看排序。它可能仍指另一选项的度量，而它现在不在查询里。
snippets:
- title: 度量需要函数和字段
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: 排序需要一个名称
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: 度量交互
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
图表还有两部分固定：度量和排序。

**度量。** 自定义查询用两列存度量：函数和字段。两者都要，所以选 **row**，先函数列再字段列。顺序重要，因为查询期望函数在前。结果是列表的列表，正是 `measures` 所持有的。选选择和对象，复制，连方括号一起替换整个值。

**排序。** 这里只替换现有引号内的一个名称，如 `sum_Amount`。一个文本值就够：`cell`，第 0 行，`sort_by` 列，字符串。括号和引号保持原样。

这再次说明绑定的主要规则。看您替换什么，选返回同样形状的函数。

保存后一次点击就改变分组、度量和顺序。同样模式可在前五和后五之间切换，或改变表格的列。
