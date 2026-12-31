---
title: 预测字段、终止状态和可操作变量
nav: 字段和结束状态
description: 向导的最后几步：把分数存进字段、说明记录何时结束、设置分段，并选用户能改的字段。
lang: zh
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/zh/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: 为分数创建字段
- at: 1746
  label: 说明记录何时结束
- at: 1771
  label: 这里：数量已填写
- at: 1795
  label: 对交易：已结束
- at: 1819
  label: 每个模型一个分段
- at: 1857
  label: 用户可改的字段
questions:
- q: 页面已经显示预测了，为什么还要存进字段？
  a: 报表、列表视图和自动化需要存下的值。以后比较预测与真实结果也需要它。
- q: 对个案解决时间预测，您会设什么终止状态？
  a: 个案已关闭。从那时起真实时间已知，无需预测，两个值可以比较。
---
向导里还剩四个选择。

**预测字段。** 对象上保存分数的自定义字段。起个用户看得懂的名字，如 Predicted Quantity。

**终止状态。** 这条规则说明记录何时结束。对 Daily Sales：数量为零或更大，即有人填了。对商机：已结束。从那时起不需要新预测，存的分数可与实际比较。

**分段。** 一个模型时跳过。两个时各给一个筛选器，让每条记录去对的模型。

**可操作变量。** 选用户能影响的字段。经理能改折扣和促销，但不能把门店搬到别的城市。如果选了城市，卡片会给出傻建议。

检查设置后点击 **Deploy**。如今向导的标签与视频略有不同，所以点 Next 前读清每一步。
