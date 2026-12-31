---
title: 选择 Einstein 学习用的数据
description: 告诉 Prediction Builder 哪个字段保存答案、从哪些过去记录中学习。您至少需要 400 条记录，两种答案各 100 条。
lang: zh
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: 选择示例记录
icon: history
permalink: "/zh/prediction-builder/how-to-choose-example-records/"
video: xnCiaQRCIX8
start: 223.1
end: 390.0
moments:
- at: 223
  label: 保存答案的字段
- at: 259
  label: 从过去记录中学习
- at: 290
  label: 旧发票和未结发票
- at: 331
  label: 检查数据
- at: 348
  label: 最少记录数
questions:
- q: 是或否预测需要多少记录？
  a: 至少 400 条过去记录，其中至少 100 条“是”和 100 条“否”。记录越多，结果通常越好。
- q: 示例集和预测集有什么区别？
  a: 示例集是结果已知的记录，模型从中学习。预测集是将要打分的未结记录。
- q: 为什么未结发票必须排除在示例集之外？
  a: 它们的结果还不知道。未付款的发票会被算作没逾期，模型就学到了错误的东西。
---
Einstein 从您已经知道结局的案例中学习。您要告诉它两件事。

**答案是什么？** 示例使用一个公式字段，发票逾期付款时为 true。只要能把答案放进报表，就能预测它。构建器还允许用筛选器描述“是”和“否”，所以不一定需要新字段。

**哪些记录已经结束？** 状态为 Pending 的发票还没有答案。其他发票都有。筛选条件“状态不是 Pending”给出用于学习的记录。处于 pending 的就是要打分的。

然后看右侧的数据检查器。您至少需要：

- 过去记录总共 400 条
- 答案为“是”的 100 条
- 答案为“否”的 100 条

它还显示有多少未结记录将被打分。

5,000 张发票中只有 40 张逾期是不够的。请用更大的分段或更长的时间范围。
