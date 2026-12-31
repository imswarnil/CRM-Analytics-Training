---
title: 用 Append 节点构建快照历史
nav: 追加和裁剪历史
description: 运行一次配方创建历史数据集，然后把每份新副本追加进去。安排计划，在数据集过大前删除旧行。
lang: zh
section: recipes
number: 15
slug: how-to-build-a-snapshot-history
icon: layers
permalink: "/zh/recipes/how-to-build-a-snapshot-history/"
video: ZjndHJc6UHs
start: 317.2
end: 620.3
moments:
- at: 317
  label: 运行一次创建数据集
- at: 372
  label: 把历史作为输入加载
- at: 438
  label: 用 append，不是 join
- at: 488
  label: 匹配字段
- at: 515
  label: 安排快照计划
- at: 570
  label: 删除旧行
questions:
- q: 为什么快照要追加而不是连接？
  a: 每份快照是同一批记录在另一个日期的状态。它们应作为新行排在下面。连接会把它们并排成列。
- q: 快照配方今天运行了两次。有什么影响？
  a: 今天的行在历史中出现两次，该日期的求和翻倍。删掉一份，并只按计划运行配方。
- q: 如何只保留一年历史？
  a: 按计划运行第二个配方。它读取历史、按快照日期筛选，并以同一数据集名称保存结果。
links:
- title: Salesforce Blogger：CRM Analytics 数据平台最佳实践
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
历史数据集存在之前不能作为输入。所以分两轮构建。

**第一轮。** 读源数据，添加快照日期，写入新数据集。运行一次。

**第二轮。** 编辑同一配方：

1. 把新的历史数据集添加为第二个输入。
2. 用 **Append**（不是 Join）连接两者。
3. 检查每个字段都在对应字段之下。
4. 输出名称保持不变，让新旧行一起保存。
5. 保存，但不要运行。今天的已经在里面了。
6. 从明天起安排计划。

第一天 500 行、第二天 400 行，历史就有 900 行。

风险在行数。时不时按快照日期筛选，例如保留一年。

视频之后，Output 节点多了一个叫 **Existing Dataset** 的选项，可以直接追加行。运行两次仍会产生重复。
