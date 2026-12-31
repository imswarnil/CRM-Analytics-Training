---
title: 数字还是是否：哪些用例适合 Einstein Discovery
nav: 数字还是是否
description: Einstein Discovery 预测一个数字或两种结果之一。看各行业示例，学会把业务问题变成指标。
lang: zh
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/zh/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: 两类主要结果
- at: 921
  label: 工具自动识别类型
- at: 975
  label: 每类长什么样
- at: 1023
  label: 业务问题示例
- at: 1084
  label: 从问题到指标
- at: 1117
  label: 各行业用例
questions:
- q: 对数字和对是否结果，Einstein Discovery 默认分别用哪种回归？
  a: 数字用线性回归，是否结果用逻辑回归。它根据结果列的类型决定。
- q: Einstein Discovery 能预测两个以上的类别吗？
  a: 能，现在可以。多分类模型处理有两个以上取值的文本结果。2021 年时仅限数字和二值结果。
- q: 经理说“我们在亏钱”。如何把它变成预测项目？
  a: 找一个能按记录衡量且人们能影响的指标，例如每笔交易的折扣或成交天数。然后决定最大化还是最小化。
links:
- title: Trailhead：认识 Einstein Discovery
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
先看您要预测的东西。它的类型决定方法。

**一个数字。** 这笔交易会带来多少收入？几天后成交？这里 Einstein Discovery 用线性回归。

**两种结果之一。** 这个客户会离开吗？这个潜在客户会转化吗？这里用逻辑回归。您不用自己选方法，工具检查结果列后挑选。

视频录制之后，Salesforce 增加了第三类：有两个以上可能值的文本结果。

真实项目不会从一个整齐的列开始。它从抱怨开始，例如“我们太慢了”或“客户在流失”。您的工作是把它变成一个能上下变化的指标：

1. 写下抱怨。
2. 问业务会如何衡量改善。
3. 检查每条记录是否都有这个值。

常见错误是让目标保持模糊。
