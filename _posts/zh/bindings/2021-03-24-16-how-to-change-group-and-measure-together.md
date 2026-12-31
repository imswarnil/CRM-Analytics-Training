---
title: 用一个切换同时改分组和度量
description: 为图表分组写绑定，再给自定义查询加第二个值，让一次点击把度量也从计数改为求和。
lang: zh
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: 绑定分组和度量
icon: chart-column
permalink: "/zh/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: 写分组绑定
- at: 634
  label: 闭合括号并测试
- at: 672
  label: 每个选项多个值
- at: 698
  label: 度量作为值
- at: 754
  label: 绑定度量
questions:
- q: 一个切换如何同时改分组和度量？
  a: 给自定义查询每个选项两个值，一个带字段，一个带度量。分组绑第一个，度量绑第二个。
- q: 紧凑度量中行计数怎么写？
  a: 写成 count 和星号一对。求和是 sum 和字段 API 名一对。
snippets:
- title: 每个选项带一个字段和一个度量
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: 带两个绑定的图表查询
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: 度量交互
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
切换就绪、列映射清掉了。现在把它们连起来。

**分组。** 在图表查询中，用取自定义查询值列的绑定替换 `groups` 的内容。配 `asObject` 的 `column` 返回列表，所以它也替换方括号。

**度量。** 一个选项可带多个值。在 JSON 中给每个选项加第二个键，例如 `measure`，存函数和字段对。然后把 `measures` 绑到该键。现在 "Type" 显示行计数，"Industry" 显示金额总和。

写第二个绑定前先测第一个。一次加两个而图表失败时，您不知道哪个错。

JSON 内绑定中每个双引号前都需要反斜杠。这是最常犯的错。复制一个能用的绑定改名称。
