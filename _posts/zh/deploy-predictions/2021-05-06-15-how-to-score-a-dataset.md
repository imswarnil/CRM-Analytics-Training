---
title: 用数据流给数据集添加预测
nav: 给数据集打分
description: 加载数据集、添加预测节点、注册结果并运行。如今配方也能做，还能添加原因和改进建议。
lang: zh
section: deploy-predictions
number: 15
slug: how-to-score-a-dataset
icon: table-properties
permalink: "/zh/deploy-predictions/how-to-score-a-dataset/"
video: rrJG90wzjqw
start: 318.9
end: 569.2
moments:
- at: 318
  label: 只用于打分的数据流
- at: 369
  label: 加载数据集，添加节点
- at: 413
  label: 预测和新列
- at: 453
  label: 用实时数据，不是训练数据
- at: 467
  label: 注册打分后的数据集
- at: 547
  label: 保存不等于运行
questions:
- q: 数据流和配方都用预测时，配方能比数据流多给数据集什么？
  a: 两者都添加预测本身。配方还能把主要原因和建议改进作为列添加。
- q: 为什么不应给训练模型用的数据集打分？
  a: 那些结果已知，而且数据集可能每月才刷新一次。用户需要基于当前数据的未结记录分数。
links:
- title: 用配方中的 Predict 节点创建智能应用
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
数据流有三个节点。

1. **加载。** edgemart 节点读取已存在的数据集。
2. **预测。** 预测节点拿这些数据，用不带对象的预测，把结果写到新列，例如 predicted_dailyQTY。
3. **注册。** 最后节点保存新数据集，例如 DailySales_Scored。

更新数据流然后运行。视频里讲者在等一个永远不来的结果，因为他只保存了。在监控中查看作业。

输入也要选对。演示为简短加载训练数据。实际中应加载仪表板背后的实时数据集，并按数据变化频率运行作业。

数据流只返回预测。新项目请用带 **Discovery Predict** 节点的配方。它还能存主要原因和改进建议，让仪表板能说出某交易为何分低。
