---
title: 什么是岭回归？打地鼠的例子
nav: 岭回归
description: 岭回归把系数压低，让弱信号消退。看 lambda 做什么，以及太小或太大时出什么问题。
lang: zh
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/zh/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: 强地鼠和弱地鼠
- at: 554
  label: 不用锤子：普通回归
- at: 568
  label: 敲得更重，误差下降
- at: 592
  label: 太重：欠拟合
- at: 623
  label: 找最佳 lambda
questions:
- q: 岭回归中 lambda 是什么？
  a: 对大系数惩罚的强度。为 0 时就是普通回归。增大时系数向零收缩。
- q: 岭回归和 lasso 有何不同？
  a: 岭回归让系数变小但通常保留每一列。lasso 能把一些设为正好零，所以还能选列。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
想象用锤子打地鼠的街机游戏。模型里每一列是一只地鼠。强地鼠带真实信号。弱的只是噪声。

普通回归不用锤子，所以每只地鼠都立着，示例中测试误差 235。岭回归全部敲打。强的保持立着，弱的倒下。

锤子大小叫 **lambda**。

- 小 lambda 已大幅降低误差。
- 更大的让系数降到正常大小。
- 巨大的把一切压平。模型于是忽略您的列，这叫欠拟合。

最佳值在中间某处。试很多值，画出各自测试误差，取最低点。本例是 0.844。

在 Einstein Discovery 中您不设 lambda。它替您选。现在也能在模型设置中选别的算法，但回归仍最容易向用户解释。
