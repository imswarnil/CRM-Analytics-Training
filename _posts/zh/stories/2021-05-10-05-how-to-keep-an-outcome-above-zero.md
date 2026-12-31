---
title: 告诉模型您的结果不能为负
nav: 设定大于等于零的目标
description: 为数量建模型时，说明数值为零或更大。看看设置界面上的其他选项以及各自何时重要。
lang: zh
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/zh/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: 选择结果和方向
- at: 1023
  label: 数值是否零或更大？
- at: 1068
  label: 不允许负数预测
- at: 1082
  label: 只要洞察还是全部
- at: 1096
  label: 让工具挑列
questions:
- q: 为什么要告诉模型结果永远不为负？
  a: 否则模型可能预测出负 20 件这种毫无意义的值。这个设置让它使用适合计数的回归形式。
- q: 什么时候负数预测是正确的？
  a: 当真实值可以低于零时，例如利润、利润率或客户净变化。这时不能把结果限制为零或更大。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
第一个设置界面问您想改善什么、朝哪个方向。这里是每日数量，越高越好。

接着是一个影响很实在的小问题：值能低于零吗？门店不能卖出负 40 顶帽子，这份数据没有退货。所以选零或更大的数字选项。这样模型永远不会给出不可能的结果。

接下来还有两个选择：

- **只要洞察，还是洞察加预测。** 有几百万行时，快速的不带预测的首次运行省等待时间。这个数据集有六列，所以全部运行。
- **自动还是手动选列。** 自动是好的起点，之后可以改选择。

Salesforce 现在用“模型”代替“故事”，所以今天您在数据集上点 **Create Model**。一些界面与视频不同，但目标和列选择仍在。
