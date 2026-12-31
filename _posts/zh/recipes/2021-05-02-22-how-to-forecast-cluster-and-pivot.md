---
title: 在配方中预测、聚类和透视
nav: 预测、聚类、透视
description: 除了公式，配方还能检测情绪、填补缺失值、预测度量、对行聚类和透视。看看各自的用途。
lang: zh
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/zh/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: 情绪和缺失值
- at: 148
  label: 用时间序列预测
- at: 176
  label: 对相似行聚类
- at: 201
  label: Aggregate 节点中的透视
- at: 214
  label: 去哪里进一步阅读
questions:
- q: Aggregate 节点中的透视做什么？
  a: 它把字段的值变成列。例如每个地区有自己的金额总和列，每个月仍是一行。
- q: cluster 转换用来做什么？
  a: 它按您选的列把相似的行分组，并把组写到每行上。常见用途是发现事先没定义的客户分群。
links:
- title: Salesforce Blogger：三步聚类
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
有些转换使用机器学习，不需要代码。

- **Detect Sentiment** 读取文本列并打分，或标为正面、负面或中性。只支持英语。
- **Predict Missing Values** 根据相关列填补文本列中的空缺。
- **Time Series Forecasting** 添加度量的未来值，例如下季度销售额。需要日期。
- **Cluster** 把相似行归在一起，并把组写在每一行上。用它发现分群。

**Pivot** 不同。它是 **Aggregate** 节点里的一个选项，叫 **Group Columns**，把字段的值变成列。最多可用两个字段。选值少的字段，因为每个值都会增加列。

视频中最后三项还是试点。它们都在 Summer '21 正式发布，所以您不再需要向 Salesforce 申请。

清楚地标明预测值，因为预测只是猜测。
