---
title: Einstein Discovery 中的 K 折交叉验证
nav: 交叉验证
description: 一次测试划分可能靠运气选错模型。看交叉验证如何让每行都参与训练和测试，并给出诚实的误差。
lang: zh
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/zh/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: 交换训练和测试数据
- at: 676
  label: 单次划分的弱点
- at: 702
  label: 两半，两个最佳值
- at: 728
  label: 用平均值，再用所有行
- at: 756
  label: 诚实的误差估计
- at: 782
  label: Einstein Discovery 中的四折
questions:
- q: k 折交叉验证做什么？
  a: 它把数据切成 k 份。每份轮流做一次测试集，模型从其他份学习，结果取平均。
- q: Einstein Discovery 用几折？
  a: 四折。每折约 25% 行，指标页显示每一折的结果。
- q: 某一折比其他差很多。可能意味着什么？
  a: 模型不稳定。数据可能太少，或某组行与其余很不同。
links:
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
第一次测试上最佳 lambda 是 0.844。现在交换两半：在旧测试点上训练、在旧训练点上测试。另一个 lambda 胜出。所以单次划分时最佳模型取决于运气。

交叉验证解决它：

1. 把数据切成相等部分。
2. 留一份测试，用其他训练。
3. 重复直到每份都做过一次测试。
4. 取平均最好的设置。
5. 在所有行上构建最终模型。

不浪费任何行，因为每行最终都用于训练。

您还得到更诚实的误差。在学过的行上测量，最终模型均方误差 1.58。在留出行上是 2.68。应告诉用户的是第二个。

示例用两份。Einstein Discovery 用四份。这大大降低过拟合风险，但若某列已含答案则帮不了。
