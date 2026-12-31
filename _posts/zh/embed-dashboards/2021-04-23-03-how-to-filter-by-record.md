---
title: 按记录筛选嵌入的仪表板
description: 用 Add Dashboard Filter 把当前客户传给每个数据集，让嵌入的仪表板只显示该客户。每个数据集都要重复一次。
lang: zh
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: 按记录筛选
icon: funnel
permalink: "/zh/embed-dashboards/how-to-filter-by-record/"
video: keuwXKOcp1g
start: 261.2
end: 436.2
moments:
- at: 261
  label: 只显示这个客户
- at: 276
  label: 添加仪表板筛选器
- at: 325
  label: 为每个数据集重复
- at: 352
  label: 选择运算符
- at: 370
  label: 何时使用筛选字符串
- at: 409
  label: 高度、标题和其他设置
questions:
- q: 嵌入的仪表板有三个图表，但有一个仍显示所有客户。为什么？
  a: 那个图表使用另一个没有筛选器的数据集。仪表板上的每个数据集都要添加仪表板筛选器。
- q: 嵌入的仪表板应该按客户名称还是客户 ID 筛选？
  a: 按 ID。两个客户可能同名，名称也可能在上次数据加载后改变。ID 是唯一的，永远不变。
- q: 嵌入筛选器能保护数据吗？
  a: 不能。它只决定该页面上显示什么。要控制用户能看到什么，请使用应用共享和行级安全。
links:
- title: Trailhead：筛选嵌入的仪表板
  url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
嵌入的仪表板必须知道当前打开的是哪条记录。筛选器构建器负责传递这个值。

1. 在 Lightning App Builder 中选中页面上的仪表板。
2. 保持筛选器构建器选中，按 **Add Dashboard Filter**。
3. 选择第一个数据集、其中的字段，以及客户上对应的字段。
4. 运算符保持 Equals，按 OK。
5. 为其他每个数据集重复。
6. 保存，打开一个客户测试。

大家最容易漏掉的是第五步。这个仪表板有三个数据集，所以需要三个筛选器。否则有些图表显示一个客户，有些显示整个公司，而且没有任何提示。

视频按客户名称筛选，因为容易理解。客户 ID 更安全，因为名称可能重复。

另一个选择是手工输入的**筛选字符串**。它在 Visualforce 页面或使用直接查询时很有用。其余设置控制高度、标题以及用户能否探索。
