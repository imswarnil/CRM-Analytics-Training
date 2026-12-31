---
title: 在记录上使用预测：规划、修改、保存
nav: 在记录上使用
description: 经理为八月规划太阳镜，得到 497，改促销后看到 903。保存记录也会把分数写到字段。
lang: zh
section: deploy-predictions
number: 11
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: "/zh/deploy-predictions/how-to-use-one-on-a-record/"
video: yS1hQtdjGr4
start: 2110.3
end: 2254.9
moments:
- at: 2110
  label: 存储字段仍为空
- at: 2130
  label: 保存记录以存下分数
- at: 2155
  label: 更好的例子：未来的销售
- at: 2193
  label: 数量留空
- at: 2205
  label: 497 及原因
- at: 2229
  label: 把促销改为 display
questions:
- q: 卡片显示分数，但同一记录上的预测字段是空的。为什么？
  a: 卡片在页面打开时计算分数。字段在记录保存或打分作业运行时写入，两者都还没发生。
- q: 为什么已结束的记录不适合演示预测？
  a: 结果已知，没什么可决定的。用未结或新记录，这样改动还能影响结果。
---
在旧记录上卡片显示 221。真实数量是 120，所以这个模型不太精确。那时预测字段仍是空的。编辑记录并保存，即使不改任何东西，221 就写进字段。

但旧销售不是真正用法。这才是：

1. 波士顿经理为明年八月建记录：太阳镜、小折扣、无促销。数量留空。
2. 卡片预测 497 并显示原因。波士顿和八月都有帮助。
3. 它建议另一种促销 display。
4. 经理改促销并保存。现在预测是 903，字段保存同一数字。

用户在工作发生的同一页面得到一个数字、一个原因和一件可做的事。

告诉用户这是估计值。模型从过去销售学习，促销下次未必同样有效。
