---
title: 什么是过拟合？如何在模型中看出
nav: 过拟合
description: 命中每个训练点的模型可能在新数据上失败。了解过拟合两个迹象：大测试误差和过大系数。
lang: zh
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/zh/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: 用来学习的十个点
- at: 406
  label: 分成训练和测试
- at: 421
  label: 穿过每个点的线
- at: 459
  label: 零误差，然后 235
- at: 473
  label: 系数太大
questions:
- q: 如何发现模型过拟合？
  a: 它在训练数据上很好，在没见过的数据上明显差。非常大且相互抵消的系数是另一迹象。
- q: 如何减少过拟合？
  a: 用更多行、删弱列、用更简单模型，或给大系数加惩罚。每个改动都在模型没见过的数据上检查。
links:
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
取十个趋势清晰的点。用五个建模型，留五个测试。

如果给模型足够自由，它画出穿过每个训练点的曲线。训练误差为零，看起来很棒。在另外五点上平方误差是 235。曲线把具体点背下来却错过了趋势。这就是过拟合。

有两个迹象：

1. **训练与测试误差差距大。** 总要在模型没学过的数据上评判。
2. **系数非常大。** 这里结果在约 -7.5 到 +5 之间，系数却从 -39 到 +19。模型加大数又减掉以命中每个点。

第二个迹象有用。如果大系数伴随过拟合，可以因系数大而惩罚模型。这就是岭回归的思路。

日常快速检查：模型看起来几乎完美时，先怀疑，后高兴。
