---
title: 预测营销活动并找到最佳促销
nav: 预测与改进
description: 输入场景，逐条检查预测，让 Einstein Discovery 比较促销。还要了解为什么可以忽略基线条。
lang: zh
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/zh/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: 输入场景
- at: 825
  label: 预测及原因
- at: 891
  label: 用您所知核对
- at: 903
  label: 哪个促销更好？
- at: 941
  label: 基线条是什么
- at: 973
  label: 零岁时的工资
questions:
- q: 什么是可操作变量？
  a: 人能改变的列，如促销或折扣。模型测试其他值并建议最好的。城市这类列能解释结果，但没人能改它。
- q: 回归模型的截距是什么？
  a: 所有输入为零时它给出的值。常在真实数据之外，单独没有业务意义。
---
打开**预测和改进**并描述活动：五月、旧金山、围巾、mail-in 返利、九折。答案约 806 件。

没人信没有原因的数字，所以逐条看。旧金山的 mail-in 返利约损失 294 件。五月在那里是淡月。围巾在该城市卖得好，城市整体也强。每点都与故事前面看到的一致，所以预测可信。

现在说明能改哪些列。选促销，工具比较选项：

- mail-in：约 806
- display：约 1,765
- coupon：约 1,780

这些是过去数据的估计。先在小活动上测试改动。

有个条叫 **baseline**。它是公式的起始值，不是平均值。对年龄和工资拟合直线，它可能说新生儿赚 23,697 美元。那远在数据之外，毫无意义。跳过这个条。
