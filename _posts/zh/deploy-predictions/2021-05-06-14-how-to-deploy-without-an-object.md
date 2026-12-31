---
title: 不带 Salesforce 对象部署预测
nav: 不带对象部署
description: 要给数据集打分或通过 API 调用预测，不带对象再部署一次同一模型。向导更短：无字段映射、无结束状态。
lang: zh
section: deploy-predictions
number: 14
slug: how-to-deploy-without-an-object
icon: package
permalink: "/zh/deploy-predictions/how-to-deploy-without-an-object/"
video: rrJG90wzjqw
start: 134.7
end: 319.1
moments:
- at: 134
  label: 给数据集打分
- at: 168
  label: 悄悄测试模型
- at: 182
  label: 仪表板上的重点交易列表
- at: 209
  label: 需要第二个预测
- at: 253
  label: 再次部署同一模型
- at: 284
  label: 选不带 Salesforce 对象
questions:
- q: 销售想先看最有希望的交易。记录页面的卡片够吗？
  a: 不够，卡片一次只显示一笔。给所有未结交易打分，用排序列表或仪表板显示，再用卡片看细节。
- q: 同一模型能在两个预测背后吗？
  a: 能。可以一次带对象部署、一次不带。改进模型时两者都要更新，否则答案不同。
---
卡片适合单条记录。有 80 个未结交易的销售想要机会最大的排在前面的列表。为此把预测加到数据集，并在上面做仪表板。

这对测试也有帮助。每天给数据打分，不告诉任何人，看模型与真实结果有多接近。

上一个视频的预测属于 Daily Sales 对象。对数据集要把同一模型部署第二次：

1. 打开模型，点 **Deploy Model**。
2. 创建新预测。名称里加个 EXT 之类，好区分两者。
3. 选不连接 Salesforce 对象部署。
4. 有多个模型时设分段，以及用户可改的字段。
5. 部署。

这个版本没有字段映射、预测字段和终止状态。列在之后使用预测处连接。API 也能用它。
