---
title: 结果绑定：从明细反向过滤父级
description: 产品系列只存在于产品数据集。隐藏查询和结果绑定把其商机传回去，让商机图表跟随点击。
lang: zh
section: bindings
number: 20
slug: what-is-a-result-binding
nav: 结果绑定
icon: waypoints
permalink: "/zh/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: 当连接不够时
- at: 57
  label: 产品系列只在产品上
- at: 97
  label: 作为桥梁的隐藏查询
- at: 140
  label: 10,000 行限制
questions:
- q: 为什么 Connect Data Sources 不能把产品系列点击传给商机图表？
  a: 商机数据集没有产品系列字段，没什么可连接的。您需要两个数据集都有的字段，如商机 ID。
- q: 结果绑定有什么风险？
  a: 它只传查询返回的行，所以行限制可能无警告地截断列表。很长的列表也可能让筛选器失败或拖慢仪表板。
snippets:
- title: 产品数据集上的隐藏查询
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: 绑定来自不同数据集的查询
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
商机在一个数据集、产品在另一个。按商机名称或行业连接两者可行，因为两个数据集都有这些字段。产品系列不同。它只在产品这边。

结果绑定分两部分架桥：

1. 产品数据集上按商机分组的隐藏查询。有人点 "Accessories" 时，分面联动只留下含配件的商机。
2. 每个商机图表上的筛选器从结果取这个商机列表。

弱点是列表大小。超过 10,000 个值行不通。隐藏查询的限制也重要：设计器中做的查询通常停在 2,000 行，所以列表可能更长时提高它的限制。

构建前问用户要什么。如果问题其实关于产品，链接到产品仪表板常是更好答案。
