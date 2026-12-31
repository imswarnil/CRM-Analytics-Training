---
title: 业务数据中好的 R 平方值是多少？
nav: 什么是好 R²？
description: 城市之类文本列也有 R²，19% 也可以有用。了解为何教科书界限不适合业务数据，以及为何条按计数排列。
lang: zh
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: "/zh/statistics/what-is-a-good-r-squared/"
video: HqbInfF2-18
start: 537.2
end: 647.1
moments:
- at: 537
  label: 把城市变成真和假
- at: 561
  label: 忘掉教科书界限
- at: 586
  label: 不同数值看起来怎样
- at: 611
  label: 为什么 19% 仍有帮助
questions:
- q: 文本列如何用于回归？
  a: 它被转为标志，每个值一个，1 为真 0 为假。这叫独热编码或哑变量编码。
- q: R² 为 0.25 的模型值得部署吗？
  a: 可能值得。与现在的决策方式比。如果现在靠猜，消除四分之一平方误差的模型就是实在收益。
links:
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
城市是文本，怎么会有 R²？Einstein Discovery 把每个城市转为真假标志，存为 1 或 0。之后计算与数字相同。

很多课程教固定界限：超过 60% 好，低于 30% 差。业务数据上忘掉它们。实验室能控制条件。门店控制不了天气、新闻或顾客心情。

视频展示数值递减的图表。80% 时点贴近线。19% 时若没人画线几乎看不出。即便如此，19% 表示该列消除了 19% 的平方误差，足以让决策更好。

当由人做选择时，低值是正常的。城市 35.3% 在此是很强的结果。

另一端要更小心。如果一列解释 95% 或以上，检查它是否是结果的另一种形式，例如预测数量时的收入。
