---
title: 在 Predictions 页面测试销售计划
nav: 测试销售计划
description: 在 Predictions 页面输入城市、月份和产品，把折扣标为可改项，并比较建议的选项。
lang: zh
section: stories
number: 14
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: "/zh/stories/how-to-test-a-sales-plan/"
video: N1Z7GYS16Ug
start: 895.3
end: 1050.8
moments:
- at: 895
  label: 模型内的假设分析
- at: 942
  label: 波士顿、五月、球衣
- at: 958
  label: 把折扣标为可改
- at: 970
  label: 三个可选折扣
- at: 1010
  label: 811 与通常平均值对比
- at: 1027
  label: 这个数字的原因
questions:
- q: 为什么预测有时没有改进建议？
  a: 您标为可改的字段已是最佳值，或没有其他值能足够提高结果。也可能没有标任何字段。
- q: 如何用 Predictions 页面向业务展示模型？
  a: 输入两三个他们熟悉的案例，把结果与他们的经验比较。如果某个原因他们觉得不对，部署前检查数据。
---
不必部署就能试模型。Predictions 页面就像用户以后看到的卡片，只是在模型内部。

1. 选您知道的值。示例中：波士顿、五月、球衣、无促销。
2. 把折扣标为可以改的值。
3. 读预测。是 811 件。
4. 看建议。5%、10% 或 20% 的折扣会提高数字，每个选项显示提高多少。

选 10%，预测上升。不再出现更多建议，因为该字段没有更好的选择了。

811 多吗？与已知平均比：全部行 335，波士顿约 800。所以对强城市是正常结果。

页面还列出每个预测的主要原因。在任何东西出现在 Salesforce 之前，这是向经理展示想法的好办法。这些选项是根据过去销售的估计，不是承诺。
