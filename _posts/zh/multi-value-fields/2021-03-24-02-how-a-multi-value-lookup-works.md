---
title: 多值查找如何添加子级数据
nav: 工作原理
description: 多值查找把子记录带到父级：数字相加，文本变成列表。看看哪些字段值得取。
lang: zh
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: "/zh/multi-value-fields/how-a-multi-value-lookup-works/"
video: pjW57Q8pi70
start: 103.5
end: 278.8
moments:
- at: 103
  label: 把明细带到更高层级
- at: 148
  label: 多行变成一行
- at: 164
  label: 文本列出，数字相加
- at: 222
  label: 会误导人的字段
- at: 250
  label: 何时使用
questions:
- q: 在多值查找中，数字和文本分别会怎样？
  a: 匹配行中的数字相加为一个值。文本值合在一起，成为一个多值字段。
- q: 为什么不应该用多值查找把单价带上来？
  a: 所有产品的价格会被加在一起，这个总和没有任何意义。只取可以相加的数字，例如金额或数量。
links:
- title: Salesforce Developers：限制多值字段
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
普通查找是向上走。您从产品（明细）出发，添加商机（父级）的字段。多值查找走相反方向：从商机出发，添加它的产品中的内容。

一个商机可以有很多产品，所以很多行必须变成一行。结果是这样的：

- **数字相加。** 三个产品金额变成一个合计。
- **文本汇集。** 三个产品名称变成一个有三个值的字段。
- **日期**得不到有用的结果，所以不要带。

您保持每个商机一行，同时得到来自下层的合计。这常常能让仪表板省掉第二个数据集。

数字要小心挑选。总金额有意义。单价没有，因为三个价格相加不代表任何东西，可它在数据集里看起来仍像一个真实的数字。

汇集出的文本只用于筛选。Salesforce 自己也建议不要按多值字段分组，因为速度慢，而且结果没有定义。
