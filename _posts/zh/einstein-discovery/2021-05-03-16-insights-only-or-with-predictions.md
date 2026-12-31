---
title: 创建故事：只要洞察还是带预测？
nav: 创建第一个故事
description: 设定目标，在仅洞察和洞察加预测间选择，了解为什么对宽数据首次运行用快速选项更好。
lang: zh
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: "/zh/einstein-discovery/insights-only-or-with-predictions/"
video: ihmdSFf7-6Y
start: 340.5
end: 520.0
moments:
- at: 340
  label: 从数据集开始
- at: 356
  label: '最大化 Survived: Yes'
- at: 373
  label: 两种故事
- at: 415
  label: 为什么首次运行要快
- at: 469
  label: 错误字段的代价
- at: 500
  label: 自动还是手动选列
questions:
- q: 您筛选了透镜再点 Create Story。故事使用哪些行？
  a: 数据集的所有行。透镜的筛选和分组不会传过去，所以要在故事本身中设置筛选。
- q: 什么时候只创建带洞察的故事？
  a: 列很多的大数据集首次运行时。不建模型所以更快，能很快看出要删哪些字段。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
可以直接从您正在探索的透镜开始故事。一个提醒：透镜里的筛选和分组不会带过来。故事读取整个数据集。

1. 设定目标：最大化 **Survived**，值为 **Yes**。
2. 选保存故事的应用程序。
3. 选类型。**Insights only** 找出数据中的关系。**Insights and predictions** 还会建模型，耗时更长。
4. 让工具选列，或自己选。
5. 创建故事。

想象您等了半小时，打开结果立刻看出某个字段不该在。删掉只要几秒，但又得等。前几轮用仅洞察，把列清理好，列表对了再建模型。

2021 年以来界面已改变。Salesforce 现在称之为创建模型，一些选项外观不同，但关于目标和列的选择相同。
