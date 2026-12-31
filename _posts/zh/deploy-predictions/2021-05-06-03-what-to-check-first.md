---
title: 部署 Einstein Discovery 模型前的检查清单
nav: 部署前清单
description: 部署向导要问什么：名称、目标、字段映射、分段和记录的结束状态。之后在 Model Manager 中监控。
lang: zh
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/zh/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: 部署会问什么
- at: 482
  label: 模型和字段映射
- at: 501
  label: 记录的结束状态
- at: 532
  label: 在 Model Manager 中监控
questions:
- q: 部署本身需要准备哪些信息？
  a: 对象、模型每个变量对应的字段、任何分段、用户可改的字段，以及判定记录结束的规则。
- q: 部署后在 Model Manager 中能做什么？
  a: 查看使用情况和统计，编辑预测下的模型，创建准确度模板，以及批量给记录打分。
---
部署是最后一步，也是最短的一步。打开向导前先备好答案，并先检查数据和模型指标。

- 预测叫什么名字？
- 它写到某个 Salesforce 对象，还是在对象之外使用，例如在数据流中或通过 API？
- 它使用哪些模型？
- 模型中每一列对应该对象的哪个字段？
- 一个模型，还是每个分段一个，例如每个地区一个？
- 要把分数存进字段吗？
- 记录什么时候结束？已结束的商机不需要再预测。

最后一个答案容易忘。它能停止无用的打分，也让您以后比较预测与真实结果。

之后在 Model Manager 中监控预测。在那里您可以查看使用情况、编辑模型、检查准确度和批量给记录打分。
