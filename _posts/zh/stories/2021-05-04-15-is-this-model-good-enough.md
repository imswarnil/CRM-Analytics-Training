---
title: R² 和 MAE：这个销售模型够好吗？
nav: 判断 R² 和 MAE
description: 平均误差 129 对一家店可以，对另一家毫无用处。读 R²、MAE 和行样本，然后为下一版设最大值。
lang: zh
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/zh/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: 把 R² 作为第一检查
- at: 1126
  label: MAE：上下 129 件
- at: 1199
  label: 大店好用，小店不行
- at: 1236
  label: 四次运行结果相近
- at: 1291
  label: 预测与实际行对比
- at: 1317
  label: 设最大值 1,100
questions:
- q: 模型 MAE 是 129。这好吗？
  a: 不知道结果的通常规模就没法说。对卖 1,300 件的店约 10%，对卖 100 件的店超过 100%。
- q: 已经有指标了，为什么还要看单行？
  a: 指标是所有行的平均。单行显示模型在哪里失败，例如总是某个城市或超大值。
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 如何评估我的模型质量？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
第一版的 R² 约 0.76。看起来不错，但一个数字不够。

**MAE** 是平均绝对误差：预测平均离真实值多远。这里是 129 件。与您数字的规模比。大多数门店每天卖 0 到 600，所以误差 20% 以上。对卖 1,300 件的店也许可接受。对卖 100 件的店，预测毫无用处。

**交叉验证**在数据的不同部分上重复训练四次。结果相近，所以模型不依赖幸运的划分。

**预测检查**显示一批行样本。有一行真实值 206、预测 353。点几条看看是否有规律。

这个模型需要改进。第一个想法是把每日数量最大值设为 1,100 再运行。稍后看结果。
