---
title: toArray：在绑定中构建度量或筛选器
description: 用 toArray 把分开的值放进一个列表，例如度量的函数和字段，或完整筛选器的字段名和值。
lang: zh
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: 用 toArray 建列表
icon: list-plus
permalink: "/zh/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: 从切换选求和或计数
- at: 1345
  label: 由两部分组成的度量
- at: 1358
  label: 一个绑定中的完整筛选器
- at: 1408
  label: 一步步读结果
questions:
- q: toArray 在绑定中做什么？
  a: 把单个值变成列表，把列表变成列表的列表。当 cell 返回一个值而查询属性期望列表时需要它。
- q: 紧凑查询中度量如何存储？
  a: 作为含函数和字段的小列表，例如 sum 和 Amount。所有度量合起来是这些列表的列表。
snippets:
- title: 函数来自切换，字段固定
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: toArray 返回什么
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
紧凑查询中度量是两部分的小列表：函数和字段。切换可能只给函数，例如 "sum" 或 "count"。`toArray` 把缺的部分放旁边。

练习仪表板对筛选器用同样技巧。第一项是字段名，写成固定文本。第二项是选中值，它也必须是列表，所以第一个里面还有一个 `toArray`。

读这类绑定时从最内层括号开始：

1. `cell` 返回什么？
2. 第一个 `toArray` 之后列表长什么样？
3. 最终形状与您要替换的 JSON 匹配吗？

常有更简单的办法。如果自定义查询中的值已经成对包含函数和字段，一个配 `asObject` 的 `cell` 就够。选下一个人读得懂的版本。
