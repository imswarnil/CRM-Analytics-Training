---
title: 用于是/否预测的逻辑回归
nav: 预测是或否
description: 结果是赢单或输单而非数字时用逻辑回归。看它为何适用、如何设目标，以及如何给数字列分组。
lang: zh
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/zh/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: 当结果不是数字
- at: 37
  label: 直线为何行不通
- at: 77
  label: 销售示例
- at: 114
  label: 把目标设为 Is Won = true
- at: 141
  label: 把数字分进桶
questions:
- q: 为什么不用线性回归预测赢单或输单？
  a: 直线没有界限，可能预测出 110% 或低于 0%。逻辑回归给出 S 形曲线，始终在 0 和 1 之间，结果可当作概率读。
- q: 等数量分桶和等宽分桶有何区别？
  a: 等数量使每桶行数大致相同，每个平均值的依据相近。等宽使每桶数值范围相同，但行数可能差很多。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
很多业务问题只有两个答案。这笔交易能赢吗？这个客户会走吗？当您选是/否列作为结果时，Einstein Discovery 默认用逻辑回归。

直线在这里行不通。想想学习时长和通过考试：时长够多后直线会给出超过 100%。逻辑曲线在接近 0 和接近 1 处变平。

示例预测赢单商机：

1. 从商机数据集创建故事。
2. 改目标。工具先建议 Amount，因为它取第一个可作结果的列。
3. 选最大化 **Is Won: true**。最小化 "false" 数学相同，但洞察更难读。

数字列被切成十组，每组行数大致相同。先保持默认。对年龄这类列，等宽分组更易读，但有些条会只有很少行。
