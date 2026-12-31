---
title: 用模型改进建议删除重复列
nav: 修复重复列
description: 两个信息相同的列把一个影响劈成两半。用改进建议找出它们，再自己决定去掉什么。
lang: zh
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/zh/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: 一个预测中的两个半份影响
- at: 1040
  label: 为什么运行这么久
- at: 1065
  label: 芝加哥和伊利诺伊的例子
- at: 1089
  label: 打开改进列表
- at: 1132
  label: 决定去掉什么
questions:
- q: 重复列总是损害预测本身吗？
  a: 通常不大，因为分开的影响仍会相加。受损的是解释：每列看起来比实际弱，且运行间结果容易变化。
- q: 应接受工具关于列的每条建议吗？
  a: 不应。它看到统计而非您的业务。删掉完全副本，但删掉人们能据以行动或解释不同事物的列前要三思。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
向故事要一个预测并看条形。Vertical 和 VCode 各显示差不多的小影响，-0.35 和 -0.31。其实是一个影响劈成两半。

这让数字难解释。假设模型给 Chicago +5、Illinois +5。如果有人问芝加哥客户值多少，正确答案是 10，因为芝加哥在伊利诺伊。单读一个数就错了一半。

**Improvements** 按钮为您列出这类问题：

- VCode 和 vertical 完全相同
- region 和 account executive 99.9% 相似
- amount 和 promotion 相关，可能因为促销给了更大的交易

如今同类建议以警报形式显示在模型页面。

决定仍在您。示例删掉 VCode，因为 vertical 更易读。保留 region、amount 和 promotion，并创建新故事。现在有两个好候选，需要公平的比较方法。
