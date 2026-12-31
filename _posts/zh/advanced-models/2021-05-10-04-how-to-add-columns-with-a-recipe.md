---
title: 用配方给数据集加列以创建新故事
nav: 用配方加列
description: 用配方把三个额外列连接到商机数据集、运行，并从结果创建第二个 Einstein Discovery 故事。
lang: zh
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/zh/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: 为什么加更多列
- at: 521
  label: 开始一个配方
- at: 547
  label: 连接第二个数据集
- at: 566
  label: 去掉重复 ID 并运行
- at: 595
  label: 创建第二个故事
questions:
- q: 用哪种连接能加列而不丢行？
  a: 从主数据集做查找或左连接，用唯一键匹配。查找返回一条匹配行，所以行数不变。
- q: 为什么 ID 列应留在模型外？
  a: 每行都不同，没有可学的模式。只会拖慢运行并误导模型。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
第一个故事不错，但一些有用的列在另一个数据集：客户主管、管理咨询占比和叫 VCode 的代码。配方能把它们汇合。

1. 从商机数据集创建配方，起清楚的名字。
2. 添加第二个数据集，按商机 ID 匹配。
3. 挑三个新列。
4. 取消勾选第二个商机 ID，因为已有一个。
5. 运行配方，在 Data Manager 中跟踪进度。
6. 在 Analytics Studio 打开新数据集，从它创建故事。

再检查目标。工具每次都建议 Amount，所以必须再次选 **Is Won: true**。漏掉的话会得到一个回答错问题的完整故事。

如今配方编辑器外观不同。您添加 Join 节点并自己选连接类型。比较前后行数：如果增加，说明第二个数据集中键不唯一。
