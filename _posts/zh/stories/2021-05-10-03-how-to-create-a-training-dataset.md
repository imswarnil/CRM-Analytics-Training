---
title: 从 Salesforce 对象创建训练数据集
nav: 构建数据集
description: 用一个简短配方把同步的 Salesforce 对象变成训练数据集：一个输入、需要的字段、一个输出。然后检查它是否运行。
lang: zh
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/zh/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: 在 Analytics Studio 中创建数据集
- at: 463
  label: 为什么用配方
- at: 532
  label: 挑选同步对象
- at: 571
  label: 选择字段
- at: 583
  label: 更多数据加在哪里
- at: 637
  label: 添加输出并保存
questions:
- q: 配方中从 Salesforce 对象拿不到任何行。先检查什么？
  a: 检查对象是否在数据同步中且同步已运行。使用已连接对象的配方读的是同步副本，不是在线对象。
- q: 训练数据集什么时候需要不止一个对象？
  a: 当结果的原因存在别处时。要预测交易，可能需要客户的行业、负责人和活动数量，所以把它们连接到商机。
---
第一次测试用 CSV 没问题。这次数据来自 Salesforce 对象，因为预测以后会回到同一对象。

1. 运行数据同步，让 CRM Analytics 有该对象的新副本。
2. 在 Analytics Studio 中选 **Create**，再选 **Dataset**，开始一个新配方。
3. 从已连接对象中选 Daily Sales，保留需要的字段。ID 或记录编号对模型没用。
4. 添加输出节点，给数据集起清楚的名字，例如带上月份。
5. 保存并运行配方。在 Data Manager 中看作业直到完成。

这个配方在输入与输出之间没有步骤，因为示例简单。真实项目中工作就在中间：连接客户和用户，或为促销期间的周添加标记。

如果对象缺失或为空，先查同步。
