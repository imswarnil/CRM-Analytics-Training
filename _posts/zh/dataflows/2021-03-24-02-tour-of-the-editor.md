---
title: 数据流编辑器快速导览
description: 从 Data Manager 打开数据流编辑器，在拥挤的画布上搜索节点，并了解组织里已有哪些数据流、是谁创建的。
lang: zh
section: dataflows
number: 2
slug: tour-of-the-editor
nav: 编辑器导览
icon: scan-search
permalink: "/zh/dataflows/tour-of-the-editor/"
video: fiVVRLc58Yw
start: 205.1
end: 423.4
moments:
- at: 205
  label: 在 Data Manager 中找到您的数据流
- at: 231
  label: 转换按钮
- at: 261
  label: 使用多个数据流
- at: 301
  label: 我们要添加的三个字段
- at: 392
  label: 在画布上搜索节点
questions:
- q: 您打开一个有 150 个节点的数据流。如何找到构建某个数据集的部分？
  a: 按数据集名称搜索 register 节点，然后沿着它的来源逐节点往回追。这能看到供给该数据集的每一步。
- q: 为什么组织里会有团队没人建过的数据流？
  a: 每个组织一开始都有一个默认的 Salesforce 数据流，而从模板创建的应用（例如 Sales Analytics）会带来自己的。
links:
- title: Trailhead：把 Salesforce 数据提取到 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
数据流放在 Data Manager 中，在配方旁边。大多数组织能看到三类：默认的 Salesforce 数据流、每个已安装模板应用各一个，以及团队自己做的。开启数据同步后可以有多个，并选择新数据集属于哪一个。

点击一个数据流会看到画布。每个方框是做一件事的节点，箭头表示顺序。顶部按钮添加新节点。

真实的数据流可能非常宽。不要拖来拖去找东西。在搜索框输入节点名的一部分，画布会移到它那里。

接下来的练习给一个商机数据集添加三个字段：

1. 前面带编号的阶段名，让阶段按销售顺序排列。
2. 每个商机以天为单位的天龄。
3. 运行的日期和时间，让仪表板能显示数据的新鲜程度。
