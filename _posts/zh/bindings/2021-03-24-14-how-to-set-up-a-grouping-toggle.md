---
title: 动态分组：设置切换
description: 准备一个改变分组的图表：创建图表查询和带字段 API 名的自定义查询，添加切换并把选择设为必填。
lang: zh
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: 分组切换
icon: toggle-left
permalink: "/zh/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: 使用场景
- at: 95
  label: 我们要做什么
- at: 126
  label: 创建图表查询
- at: 204
  label: 创建自定义查询
- at: 230
  label: 使用字段的 API 名
- at: 287
  label: 在 JSON 中看两个查询
- at: 331
  label: 把选择设为必填
questions:
- q: 为什么动态分组的值必须是 API 名？
  a: 该值替换查询中的字段，而查询只认 API 名。标签只给用户看的切换用。
- q: 为什么分组切换应是单选（必填）？
  a: 用该绑定的图表任何时候都需要分组。如果用户能清掉切换，绑定什么都不返回，图表就会失败。
snippets:
- title: 切换背后的自定义查询
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: 把自定义查询与其他查询绑定
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
目标是一个图表和一个切换。选 "Type" 条显示客户类型。选 "Industry" 同一图表显示行业。

1. 在含两个字段的数据集上创建查询。按客户类型分组并起清楚的名字，因为绑定会用它的 ID。
2. 为选项创建自定义查询。display 是用户读的内容。value 是字段的 API 名，例如 `AccountId.Type`。
3. 在仪表板放一个切换并连到自定义查询。
4. 把该查询的选择类型设为单选、必填。
5. 动 JSON 前保存仪表板。

值必须与 API 名完全一致，大小写也一样。这里的小拼写错误以后看起来像绑定坏了。

记下每个查询的 ID。设计器常在您输入的名称后加数字，例如 `_1`。
