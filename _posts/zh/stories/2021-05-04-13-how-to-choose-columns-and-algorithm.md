---
title: 为模型选择列和算法
nav: 列与算法
description: 宽数据集下自动选列如何工作、如何与业务专家审查列，以及何时更换模型算法。
lang: zh
section: stories
number: 13
slug: how-to-choose-columns-and-algorithm
icon: list-checks
permalink: "/zh/stories/how-to-choose-columns-and-algorithm/"
video: N1Z7GYS16Ug
start: 716.4
end: 895.4
moments:
- at: 716
  label: 自动还是手动选择
- at: 733
  label: 超过 50 列
- at: 748
  label: 与专家逐列审查
- at: 775
  label: 大部分为空的列
- at: 817
  label: 数字需要回归
- at: 858
  label: 让算法竞赛
questions:
- q: Einstein Discovery 中的模型锦标赛做什么？
  a: 用几种算法训练模型，保留表现最好的。比用一种算法训练耗时更长。
- q: 当树模型分数略高时，为什么可能仍保留线性模型？
  a: 线性模型更容易解释，因为每个值有清楚的影响。如果提升很小，用户可能更信任并使用简单模型。
- q: 对每一列向业务专家问什么？
  a: 它的含义、谁在何时填写、空值多常见。只在结果已知后才填的列不能使用。
---
设置界面列出所有列。如果数据集超过 50 列，视频中的自动选择最多保留 50 列，其余变灰。Salesforce 现在的限制列表没有给出最大值，所以看您界面显示什么。可以自己开关列。

不要独自做这事。约一个懂流程的人开会过一遍列表。这列什么意思？总是填写吗？大多数行为空的折扣列教给模型的很少。

视频中可能看到多出一个预测列。那是因为这个数据集已经打过一次分。您不会有，而且它永远不应作为输入。

算法也在这里设置。结果是数字，所以工具从线性模型 GLM 开始。可以选树模型，如 GBM、XGBoost 或随机森林。或启动锦标赛，全部尝试，耗时更多。

从默认开始。只有理由明确时才改。
