---
title: 需要绑定吗？三种选择
description: 分面联动、已连接数据源和分面设置靠点击解决大多数仪表板交互。看哪些情况仍需在 JSON 中绑定。
lang: zh
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: 何时需要绑定
icon: git-compare
permalink: "/zh/bindings/when-do-you-need-a-binding/"
video: vVw8j_tw7KQ
start: 769.0
end: 989.9
moments:
- at: 769
  label: 连接组件的三种方式
- at: 800
  label: 连接两个数据集
- at: 852
  label: 每个共享字段一个连接
- at: 881
  label: 选哪些查询监听
- at: 935
  label: 剩下给绑定的部分
questions:
- q: 图表必须忽略另一个图表的选择。需要绑定吗？
  a: 不需要。打开查询的分面设置，包含或排除想要的查询。
- q: 给两个只有绑定能做到的例子。
  a: 用切换改变图表的分组或度量，以及把一个查询的结果传到图表标签等属性。
- q: Salesforce 文档中的 interaction 是什么？
  a: 是绑定的新名称。Salesforce 在 Spring '20 改了词，但多数人仍说 binding。
links:
- title: 交互：限制
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
绑定曾经是几乎一切的答案。如今先看更简单的工具，因为更易构建和交接。

1. **分面联动。** 同一数据集上的查询无需任何工作就互相过滤。
2. **已连接数据源。** 共享字段（如行业）的两个数据集可在设计器中链接。人们点击的每个字段做一个连接。
3. **查询的分面设置。** 选全部、包含、排除或无，决定它响应哪些其他查询。

剩下给绑定的是对查询或组件本身的改动：另一种分组、另一个度量、跟随选择的标签，或必须从明细数据集传到更高层级的筛选。

开始前问一个问题：我只是过滤，还是在改图表？纯过滤时前三个工具通常就够。

Salesforce 文档现在把绑定叫“interactions”。两个词意思相同。
