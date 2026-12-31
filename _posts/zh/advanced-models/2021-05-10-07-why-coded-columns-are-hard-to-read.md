---
title: 为什么编码列让 Einstein Discovery 难读
nav: 避免编码列
description: CP 或 PSEC 之类代码让洞察无法读懂，代码与其标签并存则同一事物算两次。了解训练前要检查什么。
lang: zh
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: "/zh/advanced-models/why-coded-columns-are-hard-to-read/"
video: OIrIw3kVJ9c
start: 887.6
end: 1010.3
moments:
- at: 887
  label: 条太多读不了
- at: 911
  label: 没人看得懂的洞察
- at: 937
  label: VCode 解释 0.6%
- at: 966
  label: Vertical 也解释 0.6%
questions:
- q: 数据集既有行业代码又有行业名称。保留哪个？
  a: 名称。两者信息相同，但只有名称对读洞察的人有意义。
- q: 有数百个值的文本列怎么处理？
  a: 把罕见值归为 Other，或用更高层级，例如用国家代替城市。如果它其实是 ID 就去掉。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
故事现在谈到 VCode。一条洞察说某个代码在三月表现更差。您也许能猜出代码含义，但多数读者不能，也不会对看不懂的东西采取行动。

再往下，VCode 解释 0.6% 的变异。稍后 vertical 也解释 0.6%。值也对得上：CP 是消费品，PSEC 是公共部门。数据集装着代码和它的标签，即同一事实两次。

这是您能学会识别的模式。两个相近洞察百分比相同时，比较背后的列。

训练模型前：

- 在配方中把代码换成标签
- 每个事实保留一列
- 把只出现几次的值归组

最后一点也让图表可读。接近一百个条时，鼠标几乎指不准。
