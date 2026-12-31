---
title: 配方能做什么
nav: 配方能做什么
description: 配方读取同步对象和数据集，连接、清洗、添加字段，并写出一个数据集。构建之前先看看它能做哪些工作。
lang: zh
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: "/zh/recipes/what-a-recipe-can-do/"
video: RwAjt3m4uBU
start: 19.2
end: 139.7
moments:
- at: 19
  label: 配方在数据层中的位置
- at: 45
  label: 能供给配方的来源
- at: 72
  label: 配方还是数据集构建器
- at: 99
  label: 配方能做的工作清单
questions:
- q: 为什么应该在配方里而不是每个仪表板里准备数据？
  a: 工作只在配方运行时做一次。之后每个仪表板使用同一字段和同一定义，查询要算的也更少。
- q: 对新作业您选配方还是数据流？
  a: 配方。Salesforce 推荐新工作用配方，它有数据流没有的连接类型和机器学习转换。
links:
- title: Trailhead：准备您的数据
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
配方位于原始数据与仪表板之间。它读取已经在 CRM Analytics 中的数据，加以改变，再保存结果。

输入可以是同步的 Salesforce 对象、来自其他系统的同步表，或已有的数据集。输出通常是供仪表板、透镜和 Einstein Discovery 读取的数据集。

接下来几部分讲这些工作：

- 连接或查找两个来源的数据。
- 添加计算字段、日期范围和标签。
- 对行分组，并把合计带回每一行。
- 把某行与它前一行比较。
- 保留带日期的数据历史。
- 为行级安全展开层次结构。
- 一次查找多个值。
- 用预测给行打分。

有些事可以在仪表板里做。当多个仪表板需要结果时用配方。这样规则只存在一处，下次运行后改动就到达每个图表。
