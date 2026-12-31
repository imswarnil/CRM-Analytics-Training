---
title: 什么是 R 平方？一个简单解释
nav: R² 详解
description: R² 告诉您使用某列时预测误差缩小多少。用五个点、平方误差和一个简单公式来看。
lang: zh
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: "/zh/statistics/what-is-r-squared/"
video: HqbInfF2-18
start: 371.5
end: 537.4
moments:
- at: 371
  label: 城市解释 35.3%
- at: 395
  label: 图上的五个点
- at: 408
  label: 用平均值猜
- at: 439
  label: 为什么误差要平方
- at: 491
  label: 用 x 再猜
- at: 519
  label: 误差减少 40% 就是 R²
questions:
- q: 如何向业务用户解释 R²？
  a: 如果每次都猜平均值，会有一定误差。R² 是使用模型后消失的那部分误差（按平方计）。
- q: 为什么误差要先平方再相加？
  a: 平均值上下的误差相互抵消，直接求和为零。平方总为正，且给大偏差更多权重。
snippets:
- title: 示例中的计算
  lang: text
  code: |
    R2 = 1 - (squared error with the model / squared error with the average)
    R2 = 1 - (7.93 / 13.24)
    R2 = 0.40
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
第一个图给城市的值是 35.3%。这个数字是它的 R²。

用五个点说明思路。首先忽略 x，对每个点猜 y 的平均。有些偏高有些偏低。直接相加会抵消，所以先平方。总和 13.24。

现在画一条使用 x 的线。方块变小，总和 7.93。约是第一个总和的 60%，所以 40% 误差消失。R² 为 0.40。

所以 R² 比较两种猜测：一种什么都不知道，一种用了该列。为 0 时列没帮助。为 1 时没有误差剩下。

Einstein Discovery 对每列计算并把最强的放前面。所以故事从城市开始。

记住一点：R² 衡量列对预测帮多大。它不说该列是原因。
