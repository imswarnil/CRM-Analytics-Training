---
title: 构建模型前要问的六个问题
nav: 六个规划问题
description: 用关于问题、结果、明细级别、时间范围和输入的六个问题规划 Einstein Discovery 项目。
lang: zh
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: "/zh/einstein-discovery/what-to-ask-before-you-build-a-model/"
video: R1xLX3gdl0Q
start: 1300.1
end: 1612.2
moments:
- at: 1300
  label: 为什么用模板
- at: 1334
  label: 1 和 2：问题与变量
- at: 1392
  label: 3：变量可靠吗？
- at: 1477
  label: 4：一行代表什么？
- at: 1506
  label: 5：回溯多久？
- at: 1532
  label: 6：哪些输入？
questions:
- q: 如何决定用几年历史训练？
  a: 用仍然像今天业务的时期。如果两年前产品、价格或流程变了，更早的行可能教模型已不适用的规则。
- q: 为什么客户流失数据集应每个客户一行？
  a: 模型把每行当作一个观测。如果某客户出现多次，他比别人分量重，结果就不再是关于客户的。
links:
- title: Trailhead：认识 Einstein Discovery
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
打开工具前在纸上回答这六个问题：

1. **要解决什么问题？** 只定一个，哪怕会议给您十个。
2. **哪个变量追踪它？** 对流失客户，可以是流失标记。
3. **这个变量有问题吗？** 每个客户总有一天会离开，没有时间限制的标记说明不了什么。“一年内离开”更好。对促销，决定一天后还是一周后衡量。
4. **一行代表什么？** 一个客户或一个商机，不重复。
5. **需要多少历史？** 去掉业务运作方式不同的年份。
6. **哪些输入合理？** 只用预测时已知的。

最后一个问题难住很多人。丢单原因在交易结束后填写。有这个字段，模型测试时近乎完美，对未结交易毫无用处，因为该字段还是空的。
