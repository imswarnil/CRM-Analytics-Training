---
title: 数据集构建器分步教程
nav: 使用数据集构建器
description: 在数据集构建器中构建带客户和负责人明细的商机数据集：选数据流、添加关系并挑选字段。
lang: zh
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/zh/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: 从 Salesforce 数据开始
- at: 974
  label: 选择数据流
- at: 1044
  label: 从 Opportunity 开始
- at: 1075
  label: 添加 Account 和 Owner
- at: 1113
  label: 如果从 Account 开始会怎样
- at: 1192
  label: 挑选字段
questions:
- q: 使用数据集构建器后，它的步骤保存在哪里？
  a: 在您开始时选的数据流中，以节点形式提取每个对象、扩充相关字段并注册数据集。
- q: 在数据集构建器中，为什么 Account 不把 Opportunity 作为可选关系？
  a: 构建器沿着从子级到父级的查找走。Opportunity 指向 Account，所以能从 Opportunity 到 Account，反过来不行。
---
做第一个商机数据集的路径如下：

1. 选择 **Create**、**Dataset**，再选 **Salesforce Data**。
2. 命名并选一个数据流。练习时默认的就可以。真实组织中用您知道其计划的那个。
3. 选 **Opportunity** 作为第一个对象。
4. 用它节点上的加号打开关系，连接 **Account** 和 **Owner** 用户。
5. 再用每个节点上的加号添加字段：商机的金额、阶段、日期和名称，客户的名称、类型和行业，用户的全名和照片。
6. 选 **Next**，选应用程序，创建数据集。

构建器从 Salesforce 读取了连接键。

每一行仍是一个商机，因为每个商机只有一个客户和一个负责人。从 Account 开始试试，Opportunity 甚至不会出现在列表里。

按 Next 之前检查字段。之后无法返回这个界面；后续改动要在数据流中做。
