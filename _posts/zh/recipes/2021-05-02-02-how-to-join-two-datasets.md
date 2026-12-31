---
title: 在配方中用查找连接两个数据集
nav: 查找连接两个数据集
description: 把两个数据集作为输入节点加载，把一个拖到另一个上并选 Lookup。了解哪个放左边、匹配哪个键，以及前缀的作用。
lang: zh
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/zh/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: 打开新配方的两种方式
- at: 190
  label: 选两个数据集
- at: 243
  label: 决定哪一侧在左边
- at: 292
  label: 匹配键字段
- at: 304
  label: 前缀和单值查找
questions:
- q: 配方查找中，哪个输入应放左边？
  a: 您想保留其行的那个，因为查找是给它添加列。左侧每一行都保留，即使没有匹配。
- q: 为什么按名称匹配连接有风险？
  a: 名称会重复、会改、拼写有差异。记录 ID 唯一且稳定，只要两边都有就用它。
links:
- title: Trailhead：准备您的数据
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
您在一个数据集中有带负责人和客户的商机，在另一个中有来自 CSV 文件的金额。配方能把它们放进一行。

1. 在 Data Manager 中新建配方，把两个数据集都添加为输入数据。如果有几个名称相似，选之前看日期。
2. 把主数据集放左边。这里是商机。
3. 从第二个输入拖到第一个上，放到 **Join** 上。
4. 保持类型 **Lookup**。
5. 为两边选匹配字段。
6. 给来自右侧的字段输入前缀，例如 "External"。点 Apply。

练习按商机名称匹配，因为文件里没有 ID。真实项目中请让文件带记录 ID。两笔同名交易会得到同样的外部金额。

好的数据集名称在这里省时间。"Opportunities v2 final" 对下一个人毫无信息。
