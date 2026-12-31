---
title: 为什么更多女性生还？解释一个组的平均值
nav: 解释一个组
description: 打开一个组，看什么让它的平均值更高：组本身、与其他因素的组合、小影响和无法解释的部分。
lang: zh
section: einstein-discovery
number: 18
slug: how-to-explain-a-group-average
icon: chart-column-stacked
permalink: "/zh/einstein-discovery/how-to-explain-a-group-average/"
video: ihmdSFf7-6Y
start: 767.0
end: 1016.1
moments:
- at: 767
  label: 打开女性组
- at: 787
  label: 问为什么它更好
- at: 819
  label: 从 39% 到 74%
- at: 876
  label: 每个因素加了什么
- at: 930
  label: 拉低它的因素
- at: 944
  label: 小的和无法解释的部分
questions:
- q: 在“为什么发生”图表中，哪些数字是真实的，哪些来自模型？
  a: 总体平均和该组平均是从数据数出来的。两者之间的条形是模型对每个因素贡献的估计。
- q: 应该努力完全消除无法解释部分吗？
  a: 不应该。任何结果总有一部分是偶然或未记录的。能解释一切的模型多半是背下了训练数据。无法解释部分大可能意味着缺少有用字段。
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
女性生还率 74%，全体乘客平均 39%。点击女性条形问为什么更好。图表从第一个数字走到第二个。

- 两端是事实，从行中数出。
- 中间的台阶来自模型。
- 身为女性加得最多，约 27 个百分点。
- 有些组合扣分。三等舱降低结果，即使是女性。
- 有一个条形是 **unexplained**（无法解释）。

最后这个条形让新手担心，但它是诚实的。模型说这部分它没找到原因。对每个细节都有答案的模型常常是背下了训练行，对新行会表现很差。

如果只看到条形看不到文字，在浏览器中缩小。小屏幕上解释会被截掉。

这个视图给构建模型的人看。最终用户在记录上得到一个简短原因列表。
