---
title: Einstein Discovery 术语：简明词汇表
nav: 术语表
description: 分箱、特征、离群值、强指示因子、共线性、数据泄露、分段和终止状态的简单含义。
lang: zh
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/zh/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: 数据准备术语
- at: 1840
  label: 输入、类别和特征
- at: 1910
  label: 分箱与粒度
- at: 1943
  label: 离群值和强指示因子
- at: 1978
  label: 共线性与泄露
- at: 2020
  label: 预测术语
questions:
- q: 什么是 one-hot 编码？用 Einstein Discovery 需要自己做吗？
  a: 它把文本列的每个值变成自己的是否列，让模型能用。Einstein Discovery 替您做这件事。
- q: 构建模型前应如何处理离群值？
  a: 先检查是错误还是真实的。在低于 100 万的交易中出现三笔 2000 万会拉高均值，可以筛掉或给它们单独的模型。
- q: 部署模型时的字段映射是什么？
  a: 把模型的每个输入连接到一个 Salesforce 字段。如果输入缺失或映射错字段，分数准确度下降。
links:
- title: Trailhead：认识 Einstein Discovery
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**准备数据**
- **派生字段：** 您创建的字段，例如时长或标记。
- **粒度：** 一行代表什么。

**构建**
- **输入和输出：** 可能有影响的字段，以及您想改变的结果。
- **分类变量：** 文本列，在 CRM Analytics 中叫维度。
- **特征：** 模型的输入。对文本列，每个值（如一个地区）算一个特征。
- **分箱：** 把数字归入范围。
- **离群值：** 远离其他值的值。
- **强指示因子：** 几乎泄露答案的字段。
- **共线性：** 两个输入说几乎同样的事，例如区和邮政编码。
- **数据泄露：** 输入包含了事件之后的信息。

**使用**
- **分段：** 有自己模型的一组记录。
- **终止状态：** 真实结果已知的时点，例如已结束的交易。

人们常混淆第二组中的最后两个。共线性让原因难以分开。泄露让模型对新记录完全错误。
