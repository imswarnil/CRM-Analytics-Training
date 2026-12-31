---
title: 预测如何到达 Salesforce 记录页面
nav: 从数据到记录页面
description: 沿着从数据集到模型、再到客户页面上分数的路径，看分数的原因以及用户能做什么来改善它。
lang: zh
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: "/zh/einstein-discovery/how-a-prediction-reaches-a-record-page/"
video: R1xLX3gdl0Q
start: 332.2
end: 592.0
moments:
- at: 332
  label: CRM Analytics 的一部分
- at: 359
  label: 部署，或给数据集打分
- at: 389
  label: 混合 Salesforce 和外部数据
- at: 426
  label: 用户看到什么
- at: 482
  label: 分数及其原因
- at: 545
  label: 让模型发挥作用
questions:
- q: 为什么在预测分数旁显示原因？
  a: 单独一个数字难以让人信任，也没有下一步。主要原因和改进建议告诉用户这条记录该改什么。
- q: 已部署的 Einstein Discovery 模型可以用在哪里？
  a: Lightning 记录页面、给整个数据集打分的配方、流程等自动化、Tableau，以及通过 API 的其他系统。
links:
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery 是 CRM Analytics 的一层，不是单独的系统。路径如下：

1. 把数据带入数据集，来自 Salesforce、外部，或两者。
2. 准备数据：连接来源，添加需要的字段。
3. 构建故事，它背后有一个模型。
4. 把模型部署为预测。
5. 在人们工作的地方显示结果，或把分数写回数据集。

现在从用户角度看。销售人员打开一个客户。在字段和仪表板旁有个分数，例如 77，带主要原因和几个改进办法。

专家知识就这样得到分享。新销售看到以前只有老同事能给的提示，不用发邮件等回复就能行动。

最常出错的是最后一步。永远到不了页面、列表或流程的好模型什么都改变不了，所以开始构建前先规划分数在哪里出现。
