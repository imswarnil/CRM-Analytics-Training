---
title: 从数据集到预测：组成部分及其顺序
nav: 从数据集到预测
description: 数据集、配方、故事、模型和预测：各部分做什么、如何相连，以及完成的预测可以用在哪里。
lang: zh
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: "/zh/einstein-discovery/from-dataset-to-prediction/"
video: 8j8znCSR_SU
start: 1576.6
end: 1789.7
moments:
- at: 1576
  label: 您已经认识的部分
- at: 1621
  label: 先探索数据
- at: 1639
  label: 故事背后有模型
- at: 1658
  label: 一个数据集多个故事
- at: 1679
  label: 部署到一个预测之下
- at: 1743
  label: 给整个数据集打分
questions:
- q: 一个预测能使用多个模型吗？
  a: 能。在同一预测下部署几个模型，给每个一个筛选器，例如每个地区一个模型。每条记录由匹配它的模型打分。
- q: 外部系统调用预测 API 时发送和接收什么？
  a: 发送预测 ID 和记录的输入值。返回分数，如果请求，还有主要原因和改进建议。
links:
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery 使用 CRM Analytics 其余部分的同样组件，再加几个自己的。

1. **数据集。** 一切从这里开始。故事不能直接读 Salesforce 对象。
2. **配方。** 连接数据，添加时长和标记等字段。
3. **透镜。** 继续之前看看数据。值是怎么分布的？
4. **故事。** 您阅读的图表和解释。它背后是带质量数字的模型。
5. **预测。** 其他工具可以调用的部署形式。

一个数据集可以有多个故事。一个筛选早期阶段、一个筛选后期阶段，或每个地区一个。可以把它们放到一个预测下，让用户看到一个分数。

完成的预测可以出现在 Lightning 页面、响应 API 调用、在配方中给数据集添加预测列，或在 Tableau 中工作。

不要混淆故事和预测。改进了故事，在部署新模型之前用户看不到任何变化。
