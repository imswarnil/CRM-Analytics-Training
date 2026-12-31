---
title: 用 Aggregate 节点计算占客户总额百分比
nav: 占总额百分比
description: 用 Aggregate 节点按客户汇总商机，把总计查找到每一行，计算每笔交易在客户中的占比。
lang: zh
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/zh/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: 您想在每行显示的总计
- at: 213
  label: 按客户聚合金额
- at: 251
  label: 第二次加载数据集
- at: 289
  label: 把总计查找上来
- at: 369
  label: 计算百分比
- at: 496
  label: 聚合数据的其他用途
questions:
- q: 为什么 Aggregate 节点之后做查找是安全的？
  a: 聚合结果每组恰好一行。查找找到一个匹配，所以不会丢行或重复行。
- q: 什么时候会给仪表板一个聚合后的数据集？
  a: 当用户可以看团队总计但不能看背后的交易时，或不需要明细、行更少能让查询更快时。
---
某客户有 50、100、50 三笔交易。您想在每笔旁显示客户总计 200，以便显示 25%、50%、25%。

1. 加载商机数据集，添加 **Aggregate** 节点。对金额求和，按客户 ID 对行分组。
2. 再次加载同一数据集作为第二个输入。这一个保留所有交易。
3. 以交易为左侧连接两者。按客户 ID 查找，总计带前缀。
4. 添加公式：金额除以总计再乘 100。
5. 添加输出节点，运行配方。

按 ID 而不是名称分组。两个叫 "Acme" 的客户会共用一个总计。

尽快重命名总计。"Sum of Amount" 说明不了它属于哪个级别。

客户总计现在在每笔交易上重复，对该列求和会大得离谱。如果只需要百分比，就从数据集中隐藏它。
