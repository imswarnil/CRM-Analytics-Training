---
title: 每日销量用例：预测应该做什么？
nav: 每日销量用例
description: 先看最终效果：门店经理输入计划中的销售，得到预测数量、原因，以及一项能卖得更多的改动。
lang: zh
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/zh/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: Daily Sales 对象
- at: 212
  label: 一条记录说什么
- at: 239
  label: 经理为五月做计划
- at: 293
  label: 预测数量和原因
- at: 333
  label: 改折扣并保存
- at: 396
  label: 目标和度量
questions:
- q: 为什么应在训练模型之前先设计最终用户的界面？
  a: 它告诉您预测什么、针对哪条记录、在什么时刻。还能看出用户真正能改哪些字段，而这些字段必须在训练数据中。
- q: 用来训练的记录和用来打分的记录有什么区别？
  a: 训练记录已经结束，结果已知。被打分的记录仍未结，模型根据已填字段估计结果。
links:
- title: Trailhead：认识 Einstein Discovery
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
示例使用名为 Daily Sales 的自定义对象。每条记录包含月份、城市、产品、促销、折扣和销售数量。这些是已完成的销售，所以结果已知。

现在想象波士顿的一位门店经理为五月计划卖帽子。她创建一条没有数量的记录，因为还没人知道。页面上的卡片显示三样东西：

- 模型预期的数量
- 该数字的主要原因
- 一个能提高它的改动，例如 5% 折扣

她改折扣、保存，就有了计划。

要做到这点，需要一个清晰目标。这里是卖更多件，所以度量是每日数量，并且希望越高越好。金额和利润故意不考虑。

在碰任何数据之前写下来。很多项目出错是因为团队先训练模型，之后才问谁来用。
