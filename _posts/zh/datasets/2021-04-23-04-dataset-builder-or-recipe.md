---
title: 数据集构建器还是配方：规划您的数据集
nav: 规划根对象
description: 在数据集构建器和配方之间选择，然后挑出数据集所讲的对象。这第一个选择决定每行的含义。
lang: zh
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: "/zh/datasets/dataset-builder-or-recipe/"
video: "-0mp2mUjyVI"
start: 703.6
end: 943.6
moments:
- at: 703
  label: 处理 Salesforce 数据的两个工具
- at: 748
  label: 构建器替您算出什么
- at: 789
  label: 从业务问题出发
- at: 857
  label: 选择起始对象
- at: 901
  label: 为什么客户够不到商机
questions:
- q: 构建数据集时从哪个对象开始？
  a: 数据集所讲的对象，取您需要的最细层级。对商机问题从 Opportunity 开始，再查找 Account 和 User。
- q: 数据集构建器做什么而配方不做？
  a: 它读取 Salesforce 中的关系，提供已匹配好键的父对象，并把步骤写进数据流。在配方中您自己选对象并检查连接键。
---
两个工具可以组合 Salesforce 对象。**数据集构建器**了解您组织中的关系，会建议下一个对象，然后把步骤保存在数据流中。**配方**是一个可视化画布，您挑对象并指定它们如何连接。新工作应放在配方里，但构建器是学习对象关系的好办法。

无论用哪个，先规划。写下人们问的问题：每个负责人成交了多少、在哪个行业、在哪个州？这些问题告诉您主题和字段。

接下来选根对象，也就是一行代表的东西。对销售问题来说是商机。从那里向上查找它的客户和负责人，因为每个商机各有一个。

从错误的一端开始是经典错误。客户位于它的商机之上，所以从客户做查找无法把它们全部带进来。先选最低层对象，向上走。
