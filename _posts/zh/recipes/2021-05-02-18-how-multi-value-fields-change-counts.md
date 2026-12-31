---
title: 配方中的多值字段：计数如何变化
nav: 多值字段
description: 多选选项列表可以按一段长文本计数，也可以按单独的值计数。看看数字有何不同，以及为什么同步的 Salesforce 选项列表无需额外设置。
lang: zh
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/zh/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: 多值的两种含义
- at: 471
  label: 三条带颜色的记录
- at: 498
  label: 按单独的值计数
- at: 511
  label: 按一段文本计数
- at: 535
  label: 由数据同步识别
questions:
- q: 三条记录分别是 Black、Black;White、Black;White;Red。按颜色计数多值字段显示什么？
  a: Black 3、White 2、Red 1。总和是六而记录只有三条，因为每条记录为它含有的每个值各计一次。
- q: 能在配方公式中使用多值字段吗？
  a: 只能用多值函数，例如 size 计算值个数，或 array_join 转成文本。大多数其他转换不支持这类字段。
---
在配方里“多值”有两种意思。

第一种是保存多个值的**字段**，例如多选选项列表。第二种是返回多个匹配的**查找**。这部分讲字段。

取三个产品：一个黑色，一个黑白，一个黑白红。

- 作为多值字段读取，黑色出现三次，白色两次，红色一次。CRM Analytics 知道它们是不同颜色。
- 作为纯文本读取，得到三个组各一条记录，因为每种组合是独立的值。

第一种结果回答“有多少产品有黑色？”。第二种几乎从不帮忙。

对同步的 Salesforce 对象上的多选选项列表，同步应能识别类型，您无需设置。在数据流中可以在 digest 节点设置。

告诉用户这种图表的条形加起来会超过记录数。这是正确的，但乍看像错了。
