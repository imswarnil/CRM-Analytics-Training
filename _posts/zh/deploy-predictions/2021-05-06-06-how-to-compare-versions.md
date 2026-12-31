---
title: 部署前比较模型版本
nav: 部署前比较
description: 改一个设置、再运行，把两个版本并排放。看 R²、MAE 和变化的洞察，再决定部署什么。
lang: zh
section: deploy-predictions
number: 6
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: "/zh/deploy-predictions/how-to-compare-versions/"
video: yS1hQtdjGr4
start: 1138.7
end: 1444.0
moments:
- at: 1138
  label: 洞察中的新功能
- at: 1158
  label: 设置中的警报和相关性
- at: 1184
  label: 版本历史
- at: 1197
  label: 选算法或让它选
- at: 1250
  label: 测试：不带城市的模型
- at: 1313
  label: 两个模型并排
- at: 1376
  label: 哪些洞察变了
questions:
- q: 一个模型的两个版本使用不同行。比较时要记住什么？
  a: 指标是在不同数据上测的，更好的数字可能只意味着行更容易。比较各版本在您真正要打分的记录上表现如何。
- q: 如何判断模型可以部署？
  a: 质量足以支持它服务的决策，主要原因对业务说得通，且最近几次改动没有带来实质提升。
---
不要部署第一个版本。试几个改动并比较。

设置显示警报：离群值、很强的预测因子、可能的重复。那里也可以选别的算法，或让工具选最好的。每次改动生成新版本，版本历史能带您回到旧版。

做个测试，按警报建议去掉城市。R² 降到约 0.32，模型损失很大。城市应保留。

有两种比较方式：

- **模型。** 并排看两个版本的 R²、MAE 等指标。R² 越高、MAE 越低越好。
- **洞察。** 看哪些图表变了。在小改动后很有用，例如删掉没有促销的行。

改列时也可以不完整运行就重新计算相关性。能快速得到初步想法。

视频之后按钮位置变了，但工作相同：改、运行、比较。
