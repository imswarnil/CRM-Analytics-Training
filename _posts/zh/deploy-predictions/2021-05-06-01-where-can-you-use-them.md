---
title: Einstein Discovery 预测可以用在哪里？
nav: 三个使用位置
description: 从数据到已部署预测的路径，以及它能去的三个地方：Salesforce 对象、CRM Analytics 数据集，或通过 API 的另一个系统。
lang: zh
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: "/zh/deploy-predictions/where-can-you-use-them/"
video: yS1hQtdjGr4
start: 42.9
end: 221.0
moments:
- at: 42
  label: 把数据组合成一个数据集
- at: 105
  label: 训练前先看一眼
- at: 143
  label: 预测是一个有名字的容器
- at: 167
  label: 在 Salesforce 记录上
- at: 181
  label: 通过 API 或进入数据集
- at: 208
  label: 不止一个分数
questions:
- q: 什么时候应给数据集而不是 Salesforce 对象打分？
  a: 当人们需要在一个仪表板中看很多预测、数据不在 Salesforce 对象上，或想在用户看到前悄悄测试模型时。
- q: 除了分数，预测还给您什么？
  a: 分数的主要原因，以及对用户能影响的字段的建议改动。能得到多少取决于在哪里使用预测。
links:
- title: Trailhead：预测并改善结果
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
部署前的工作有固定路径。从 Salesforce 或别处带入数据，组合成一个数据集，在透镜中查看，训练模型。最后可能有几个，例如每个地区一个，或大额交易一个、小额一个。

要使用它们，您创建一个**预测**。把它想成一个有名字的盒子。Salesforce 调用盒子，模型在里面。以后可以替换模型而不改显示它的页面。

预测可用在三个地方：

1. **Salesforce 对象。** 用户在记录页面看到卡片，分数可以存到字段。
2. **数据集。** 作业给每行添加分数，供仪表板使用。
3. **另一个系统。** 它通过 API 发送值并拿回预测。

尽早决定。位置决定计算分数时哪些字段可用，您的模型应只需要这些字段。
