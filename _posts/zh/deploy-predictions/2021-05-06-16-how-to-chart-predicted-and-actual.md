---
title: 在透镜中绘制预测值与实际值
nav: 预测与实际图表
description: 探索打分数据集：列出某城市的重点商品，再做每条记录一点的散点图，看模型哪里错。
lang: zh
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/zh/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: 分数能做什么
- at: 638
  label: 两个平均值：真实与预测
- at: 671
  label: 波士顿的热门商品
- at: 740
  label: 按单条记录分组
- at: 780
  label: 改为散点图
- at: 824
  label: 点散开的地方
questions:
- q: 如何在 CRM Analytics 中做实际对预测图？
  a: 在透镜中打开打分数据集，添加真实值和预测值的平均，按记录 ID 或名称分组，选散点图。
- q: 为什么此图按记录而不是按城市分组？
  a: 城市平均掩盖误差，因为偏高和偏低互相抵消。每条记录一点能显示它们。
---
打分数据集每条记录有两个数字：真实数量和预测数量。在透镜中打开。

**用于规划的列表。** 筛选到波士顿，按商品分组，按平均预测数量排序。您看到什么应卖得最好。演示只有旧记录。数据里有八月的计划记录时，这个列表能帮经理订对货。

**用于检查的图表。**

1. 添加真实数量和预测数量的平均。
2. 按记录名称分组，让每条记录是一个点。
3. 改为散点图。关掉图例，把点缩小。

好的预测靠近对角线，即两数相等处。这里点在几处散开，主要是大数量。一些很大的销量预测只有约 500。

模型页面有类似图表，但您自己的版本可以按城市或月份筛选找出弱点。
