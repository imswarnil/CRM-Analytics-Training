---
title: 分段回归：模型如何跟随曲线
nav: 分段回归
description: 业务数据很少是直线。看把一列切成十组如何跟随曲线，以及为何仍应审查每个故事。
lang: zh
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: "/zh/statistics/what-is-piecewise-regression/"
video: o2_2j4X1KQI
start: 1020.4
end: 1238.5
moments:
- at: 1020
  label: 不是一切都是直线
- at: 1051
  label: 近看好像是平的
- at: 1078
  label: 温度和用电
- at: 1118
  label: 一条线错过曲线
- at: 1130
  label: 两段，然后十组
- at: 1186
  label: 为什么必须审查故事
questions:
- q: 线性模型如何描述曲线？
  a: 把输入切成区间，让每个区间有自己的影响。很多短台阶或线段合起来紧贴曲线。
- q: 指标好的模型为什么仍要人来审查？
  a: 它可能学到您没打算的东西，例如结果之后才填的列。指标看不出来，但懂流程的人会注意到。
---
线性模型听起来对现实太简单。诀窍是分段。站在田里地面看起来是平的。把曲线切成短段，每段几乎是直的。

例子是芝加哥一栋房子的用电对温度。RMSE 是典型误差，越低越好：

- 总猜平均：8.8
- 一条直线：7.45
- 两段，在 50 度（空调启动处）切开：5.37
- 十组，Einstein Discovery 的做法：5.40

两段版需要懂房子的人。十组版毫无知识就接近了。

那为什么还要自己读故事？工具懂数学，您懂业务。如果某洞察看起来奇怪，有三种选择：添加能解释它的数据、删掉引起它的列，或接受您自己的想法错了。据此决策前检查、修改、再运行。
