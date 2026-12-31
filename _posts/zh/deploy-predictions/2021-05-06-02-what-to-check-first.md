---
title: 部署 Einstein Discovery 模型前的检查清单
nav: 部署前清单
description: 先检查行级别、离群值、泄露字段和指标。再收集部署向导要问的答案：对象、字段、结束状态。
lang: zh
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: "/zh/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 221
end: 555
moments:
- at: 235
  label: 在数据中准备的字段
- at: 309
  label: 一行代表什么
- at: 348
  label: 交易金额中的离群值
- at: 397
  label: 泄露答案的字段
- at: 462
  label: 部署会问什么
- at: 501
  label: 记录的结束状态
questions:
- q: 部署模型前应排除哪些错误？
  a: 行级别错误、结果之后才填的字段、极端值，以及没人检查过的指标。在用户看到分数前修复都更便宜。
- q: 部署本身需要准备哪些信息？
  a: 对象、模型每个变量对应的字段、任何分段、用户可改的字段，以及判定记录结束的规则。
---
部署只要几分钟。它之前的检查决定预测是否有用。

**数据**

- 一行必须是您预测的一个对象。流失是一个客户，交易是一个商机。
- 看极端值。如果大多数交易在 10 万到 100 万之间，300 万的交易就不寻常。
- 删掉含答案的字段，例如流失原因。
- 比较各版本指标，选一个。

**部署**

- 预测给哪个对象，还是不给？
- 模型中每一列对应该对象的哪个字段？
- 一个模型，还是每个分段一个？
- 要把分数存进字段吗？
- 记录什么时候结束？已结束的商机不需要再预测。

最后一个答案容易忘。它能停止无用的打分，也让您以后比较预测与真实结果。

之后在 Model Manager 中监控预测。
