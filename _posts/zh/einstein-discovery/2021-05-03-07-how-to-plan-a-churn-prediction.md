---
title: 分步规划客户流失预测
nav: 示例：客户流失
description: 把六个规划问题用在客户流失上：设置标记、时间窗口、行级别、历史和应避免的输入。
lang: zh
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: "/zh/einstein-discovery/how-to-plan-a-churn-prediction/"
video: 8j8znCSR_SU
start: 4.4
end: 127.6
moments:
- at: 4
  label: 问题和标记
- at: 17
  label: 每个客户总有一天离开
- at: 45
  label: 使用时间窗口
- at: 57
  label: 每个客户一行
- at: 82
  label: 去掉流失原因
questions:
- q: 如何为预测定义流失标记？
  a: 把它和期间挂钩，例如“12 个月内停止购买”。这样每个客户按同一规则判断。
- q: Einstein Discovery 中的强指示因子警告是什么？
  a: 它表示某个输入几乎解释了全部结果。该字段常常是事后填写的，检查它，通常要删掉。
---
再看六个规划问题，现在用流失项目的真实答案。

- **问题：** 希望更少客户离开。
- **变量：** 当客户停止与我们做生意时为 true 的标记。
- **弱点：** 迟早每个人都会停。所以加一个窗口，例如一、两或三年，只计窗口内离开的客户。
- **行级别：** 每行一个客户。
- **历史：** 选加载几年，确保与窗口匹配。
- **输入：** 客户离开前可能已知的字段。

陷阱是流失原因。它只对已经离开的客户有值，会泄露答案。Einstein Discovery 通常能发现并显示强指示因子警告，但最好自己删掉这种字段。

这些只要一个短会。在加载任何数据前做，因为之后改定义意味着重建数据集。
