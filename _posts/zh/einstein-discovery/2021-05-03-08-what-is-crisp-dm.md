---
title: CRISP-DM：预测项目的六个步骤
nav: CRISP-DM 方法
description: CRISP-DM 把预测项目分成六步，从业务理解到部署。看看在 Einstein Discovery 中每步做什么。
lang: zh
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/zh/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: 从业务开始
- at: 196
  label: CRISP-DM 方法
- at: 247
  label: 理解和准备数据
- at: 277
  label: 构建多个模型
- at: 302
  label: 部署前先评估
- at: 338
  label: 先在少数用户中悄悄测试
questions:
- q: CRISP-DM 的六个步骤是什么？
  a: 业务理解、数据理解、数据准备、建模、评估和部署。常常要回到前面的步骤。
- q: 什么是预测的 dark launch（暗启动）？
  a: 模型在真实记录上运行，但只有少数人能看到分数，或没人能看到。几周后比较预测和实际结果，再给所有人。
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM 是一种古老而知名的数据项目做法。

1. **业务理解。** 把所有愿望归结为一个结果。
2. **数据理解。** 看您有哪些字段、缺哪些。
3. **数据准备。** 连接来源、创建字段，通常在配方中。
4. **建模。** 运行几个版本并比较。
5. **评估。** 检查质量，可能的话和数据科学家一起。
6. **部署。** 把预测交给用户。

注意其中关于模型的部分很少：只有第 4、5 步。其余取决于您对业务和数据的了解。

在评估与部署之间考虑做安静测试。让几位有经验的用户看分数，或在后台给记录打分，几周后与实际情况比较。

部署不是终点。行为在变，模型会变旧。在 Model Manager 中监控其准确度。很多团队规划了构建却忘了这部分，然后分数不再准了也没人发现。
