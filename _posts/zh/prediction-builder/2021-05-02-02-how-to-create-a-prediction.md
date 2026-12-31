---
title: 创建预测并选择分段
description: 在 Setup 中新建预测，选择 Salesforce 对象，并用分段排除答案已知的记录。
lang: zh
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: 创建并分段
icon: target
permalink: "/zh/prediction-builder/how-to-create-a-prediction/"
video: xnCiaQRCIX8
start: 125.7
end: 222.8
moments:
- at: 125
  label: 在 Setup 中打开 Prediction Builder
- at: 151
  label: 命名并选择对象
- at: 174
  label: 为什么使用分段
- at: 193
  label: 排除显而易见的情况
questions:
- q: Einstein Prediction Builder 中的分段是什么？
  a: 一个决定预测针对哪些记录的筛选器。分段之外的记录不用于学习，也得不到分数。
- q: 什么时候会为同一问题建两个预测？
  a: 当两组行为差异很大，例如新客户和老客户，并且每组都有足够的记录可学习时。
---
1. 在 Setup 中打开 Einstein Prediction Builder。
2. 新建一个预测，起个清楚的名字。这里叫 "Will Pay Late"。
3. 选择对象。标准对象和自定义对象都可以，这里是自定义的 Invoice 对象。
4. 决定是否需要分段。

分段就是对记录的筛选。使用它有两个好理由。

**各组行为不同。** 两个州或两个国家的客户付款方式可能大不相同。可以为每组建一个预测。

**答案显而易见。** 有些客户自动付款，所以从不逾期。对他们没什么可预测的。如果把他们留在里面，结果会比实际好看，因为简单情况总是对的。在示例中，只包含关闭了自动付款的发票。

不要切得太细。每个分段需要足够的旧记录来学习，所以除非有理由拆分，否则从整组开始。
