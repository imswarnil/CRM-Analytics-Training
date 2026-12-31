---
title: columnMap：为什么动态图表会坏
description: 图表在 columnMap 中记住字段。绑定分组前先在组件和查询中清掉它，否则图表会找旧字段。
lang: zh
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: 清除列映射
icon: table-2
permalink: "/zh/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: 哪个查询需要改
- at: 422
  label: 查询中的列映射
- at: 460
  label: 找到用该查询的组件
- at: 496
  label: 组件中的列映射
- at: 508
  label: 为什么在两处
questions:
- q: 仪表板 JSON 中的 columnMap 是什么？
  a: 它告诉图表哪个字段放哪部分，如条、坐标轴或 trellis。构建图表时设计器替您写。
- q: 能在 columnMap 中放绑定吗？
  a: 不能，那里不支持绑定。删掉映射，让图表根据新查询结果自己确定列。
snippets:
- title: 视频中：没有映射
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: Salesforce 指南中：空的 columns 列表
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: 分组交互
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
图表保存一个字段小映射：这个在坐标轴，那个作条形。它叫 `columnMap`。如果绑定改了分组，映射仍指旧字段，图表就不工作。

您不能绑定映射，所以清掉它，只对会变化的图表：

1. 打开 JSON，在 steps 下找到您的查询。
2. 滚到它的 `columnMap`，折叠、删内容、输入 `null`。
3. 搜查询 ID 找使用它的组件。
4. 在那里做同样操作。

组件那处才算数。查询有一份副本，是因为有人把查询再拖到页面时设计器会用它。两处都清掉，问题就不会回来。

Salesforce 指南给出组件的第二种办法：用空的 `columns` 列表替换 `columnMap`。两种情况下图表都自己重新映射字段。
