---
title: 假设预测、模型指标与提醒
nav: 假设分析与模型质量
description: 用假设预测测试一位乘客，查看指标页面，并决定当工具说两个字段几乎相同时怎么办。
lang: zh
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/zh/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: 试一位乘客
- at: 1041
  label: 预测与改进
- at: 1066
  label: 指标页面
- at: 1117
  label: 系数和阈值
- at: 1173
  label: 舱位和票价看起来一样
- at: 1224
  label: 两个版本都测试
questions:
- q: Einstein Discovery 中的假设分析是什么？
  a: 您为想象的记录输入值，看预测结果、原因和可能的改进。这是检查模型是否合理的快速办法。
- q: 两个输入字段高度相关。如何决定保留哪个？
  a: 问业务方它们是否真的总是一起变化。然后每个版本各建一个模型，比较质量。结果相近时保留更容易解释的那个。
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
信任模型前用三种方式测试。

**1. 试一个案例。** 在预测页面输入一位乘客：28 岁、二等舱、船上无亲属。模型预计此人遇难，并显示什么会改变结果，例如不同的票价。

**2. 看质量。** 因为结果是是或否，您看到 AUC、混淆矩阵和可移动的阈值。样本行并排显示预测和实际结果。用全量数据的指标做决定。

**3. 读建议的更新。** 这里工具说舱位和票价几乎相同。总是如此吗？也许有些头等舱票打折出售。单靠数据说不清，但卖票的人说得清。

如果没人知道，去掉其中一个字段建一个版本比较。不要仅因为有条消息建议就删字段。
