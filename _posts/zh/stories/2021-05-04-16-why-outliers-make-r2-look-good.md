---
title: 为什么离群值会让 R² 看起来过好
nav: R² 与离群值
description: R² 把您的模型与简单猜平均值比较。几个极端值让那个猜测很糟，分数上升而模型并没变好。
lang: zh
section: stories
number: 16
slug: why-outliers-make-r2-look-good
icon: divide
permalink: "/zh/stories/why-outliers-make-r2-look-good/"
video: N1Z7GYS16Ug
start: 1442.3
end: 1714.5
moments:
- at: 1442
  label: 一句话讲 MAE
- at: 1470
  label: R² 背后的思路
- at: 1499
  label: 猜平均值，还是用模型
- at: 1541
  label: 完美模型得 1
- at: 1568
  label: 比较何时不公平
- at: 1647
  label: 离群值是常见原因
questions:
- q: 删掉离群值后 R² 下降，但 MAE 也下降。哪个版本更好？
  a: 大概是新版本，因为它的典型误差更小。旧 R² 高部分是因为极端值让平均值成为很差的猜测。记住两个版本覆盖的行不同。
- q: R² 为 0 是什么意思？
  a: 模型不比总是预测数据平均值好。
snippets:
- title: R² 公式
  lang: text
  code: |
    R² = 1 - (squared error of the model / squared error of the average)

    Error of the model is 0         -> R² = 1
    Same error as the average       -> R² = 0
---
假设没有模型。对任何一笔销售最好的简单猜测是平均值 335。您常常猜错，这个误差可以衡量。模型也有误差。R² 用第二个除以第一个，再用 1 减去结果。

几乎没有误差的模型接近 1。和简单猜测一样差的模型得 0。

现在加几天 3,000 或 5,000 件的数据。对这些行，猜平均值糟透了，误差又是平方的，所以分量很大。您除以的那个数变得巨大。分数变小，R² 上升。您的模型没有改善。只是对手更弱了。

所以把非常高的 R²（如 0.95）当作警告。看离群值，也检查 MAE。

这对预测数字最重要。是/否模型用别的指标。
