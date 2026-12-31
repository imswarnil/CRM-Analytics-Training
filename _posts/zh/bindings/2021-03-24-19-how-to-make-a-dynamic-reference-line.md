---
title: 绑定参考线的值和标签
description: 参考线的值用结果绑定，标签用带默认文本的选择绑定，再把两者拼起来并取整。
lang: zh
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: 绑定值和标签
icon: ruler
permalink: "/zh/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: 在 JSON 中找到参考线
- at: 1403
  label: 获取示例语法
- at: 1489
  label: 绑定值
- at: 1562
  label: 查 ID 和字段名
- at: 1611
  label: 来自选中行业的标签
- at: 1675
  label: 无选择时的文本
- at: 1727
  label: 一个标签里两个绑定
- at: 1802
  label: 取整
questions:
- q: 一个文本属性能含两个绑定吗？
  a: 能。写普通文本，每个绑定放在自己的双花括号里。最终文本把它们拼起来。
- q: 绑定在文本中显示的数字在哪里取整？
  a: 在源查询中，例如用 SAQL 的 round。绑定原样传值。
snippets:
- title: 跟随仪表板的参考线
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: 在隐藏查询中取整
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: 设置参考线和标签
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
线有一个值和一个标签，两者都能绑定。

**找到线。** 在 JSON 中搜参考线的文本。如果在图表组件中加的线，它在组件下出现一次。如果在构建查询时加的，查询里也有。组件下那个是用户看到的。

**值。** 用 `.result` 从隐藏查询取 `avg_Amount`。现在有人选州时线会移动。

**标签。** 用 `.selection` 从人们点击的图表取行业。无选择时 `coalesce` 写 "All industries"。

**两者一起。** 标签是纯文本，所以能含两个绑定、中间夹一个词：行业、"average" 和金额。

如果数字小数很多，在隐藏查询中取整。没有别的组件用该查询，所以改动安全。

这里多数错误出在两个名称上。查询 ID 常以您没输入的 `_1` 结尾。度量是 `avg_Amount`，不是图表中看到的标签。

改后标签不见了，可能是图表没地方放它。先把组件放大再找错。
