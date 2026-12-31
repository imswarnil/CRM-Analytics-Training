---
title: 累计捕获率、提升度和 Gini 详解
nav: Gini 和提升度
description: 读累计捕获图：最高分交易中有多少赢单、如何算提升度，以及 Gini 系数在比较什么。
lang: zh
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/zh/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: 打开模型指标
- at: 26
  label: 读捕获率图
- at: 40
  label: 从捕获率到提升度
- at: 66
  label: 60% 的交易占 80% 的赢单
- at: 92
  label: Gini 系数
questions:
- q: 打分前 10% 的线索占全部赢单 25%。提升度是多少？
  a: 2.5，即 25% 除以 10%。该组的线索赢单可能性是随机挑选的 2.5 倍。
- q: Gini 系数为 0 是什么意思？
  a: 模型排序记录不比随机好。值 1 是完美排序，在真实数据中通常意味着某列泄露了答案。
snippets:
- title: 提升度和捕获率
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
当几个故事都说得通时，让数字选。打开故事右上菜单，选模型指标。

第一个图是累计捕获率。想象所有交易按分数排序，最好的在前。图表显示每一步后您找到了多少比例的真实赢单。

- 最好的 10% 交易占 25% 的赢单。25 除以 10 得**提升度** 2.5。
- 最好的 60% 占近 80% 的赢单。

第二条很容易对销售经理解释：跳过最弱的 40% 交易，大约损失五分之一赢单。

**Gini 系数**把图表变成一个数。它衡量模型位于随机排序与完美排序之间何处。有用的模型在 0 和 1 之间，越高越好。

Gini 只评判记录顺序。它不说哪个分数应算“是”。为此需要阈值。
