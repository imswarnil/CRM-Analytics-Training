---
title: 预测中缺少字段会怎样
nav: 缺失字段值
description: 缺值时仍能得到分数，但可靠性降低。看如何用父记录字段，以及为什么每个字段都要映射。
lang: zh
section: deploy-predictions
number: 13
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: "/zh/deploy-predictions/what-happens-when-fields-are-missing/"
video: rrJG90wzjqw
start: 27.5
end: 135.0
moments:
- at: 27
  label: 接下来的两种使用方式
- at: 39
  label: 多个模型，一个预测
- at: 55
  label: 使用父记录字段
- at: 69
  label: 缺少部分值的分数
- at: 113
  label: 小箭头在哪里
questions:
- q: 如何看出某预测缺了一些字段？
  a: API 响应中的导入警告列出缺失列。Model Manager 中的预测上也有警告指出未填的列。
- q: 商机模型需要客户的行业。要把字段复制到商机吗？
  a: 不用。在字段映射中可从商机走到父客户，在那里选行业。
---
您已经在记录页面上用过预测。接下来是数据集和 API。在此之前有条规则适用于三者：预测的好坏取决于它得到的值。

想象您问同事会卖多少。您说了城市和产品，没说月份和折扣。他仍会给您一个数字，只是更弱。Einstein Discovery 也一样。它不会报错停下，所以可能没人发现。

避免办法：

- 把模型每一列映射到字段。
- 使用相关记录的字段。映射界面中字段旁的小箭头打开父对象。从商机能到客户及其字段。
- 不在 Salesforce 中的值从额外数据集取。

如果一个预测下有多个模型，逐个检查。它们可能使用不同列。
