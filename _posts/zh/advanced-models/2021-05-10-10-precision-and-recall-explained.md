---
title: 准确率、精确率和召回率：设好阈值
nav: 精确率和召回率
description: 分数只有配阈值才变成是或否。了解准确率、精确率和召回率如何随它变化，哪个适合您的业务场景。
lang: zh
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/zh/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: 三个要关注的指标
- at: 156
  label: 阈值把分数变成是或否
- at: 169
  label: 混淆矩阵
- at: 196
  label: 精确率：别浪费钱
- at: 261
  label: 召回率：别漏掉赢单
questions:
- q: 什么时候精确率比召回率更重要？
  a: 当错误的“是”代价高时，例如昂贵礼品或上门拜访。当漏掉的“是”更糟时，例如欺诈或即将流失的客户，您要高召回率。
- q: 提高阈值时精确率和召回率怎样变？
  a: 召回率下降或不变，因为标为“是”的记录更少。精确率通常上升，因为只剩最确定的。
- q: 为什么 95% 准确率可能是坏结果？
  a: 如果只有 5% 客户流失，总说“留下”的模型准确率 95% 却一个也找不到。还要看稀少组上的召回率和精确率。
snippets:
- title: 公式
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
模型给出 0 到 1 之间的分数。要行动就需要是或否，所以选阈值。高于它的都是“是”。

混淆矩阵接着计四种情况：对的是、对的否、错的是和错的否。三个指标由此而来。

- **准确率**是所有答案中正确的比例。示例中阈值 0.56 约给出 74%。
- **精确率**问您的“是”里有多少正确。阈值设很高几乎每个都对，但只挑出五笔交易。适合昂贵的营销活动。
- **召回率**问您找到多少真实赢单。阈值设低几乎能全抓到，同时仍剔除无望的交易。

没有对所有人都最好的设置。按佣金拿钱的销售团队不会接受只有五笔的清单。选之前问哪个代价更大：错的“是”还是漏的“是”。

F1、F2 和 F0.5 用不同权重把精确率和召回率合成一个数。
