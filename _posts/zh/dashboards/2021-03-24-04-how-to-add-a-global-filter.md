---
title: 给仪表板添加全局筛选器
nav: 全局筛选面板
description: 添加全局筛选面板、选字段、为查看者锁定某个值并设置匹配的样式。同时了解为什么提早筛选能让图表更快。
lang: zh
section: dashboards
number: 4
slug: how-to-add-a-global-filter
icon: funnel
permalink: "/zh/dashboards/how-to-add-a-global-filter/"
video: pBkGxhKw5p4
start: 583.5
end: 830.5
moments:
- at: 583
  label: 全局筛选器做什么
- at: 597
  label: 2000 万行还是 500 万行
- at: 645
  label: 添加面板及其字段
- at: 701
  label: 锁定筛选器
- at: 729
  label: 删除面板，保留筛选
- at: 760
  label: 让面板与页面协调
questions:
- q: 全局筛选器和列表组件有什么区别？
  a: 全局筛选器把同一条件应用到多个查询，但不能触发选择绑定。列表组件有自己的查询，它的选择可以筛选其他组件或驱动绑定。
- q: 全局筛选器如何帮助性能？
  a: 它缩小每个查询要读的行数。一个大数据集上有十个图表时，省下的量算十次。
- q: 锁定的筛选器能保护数据吗？
  a: 不能。它只固定这个仪表板显示什么。要控制用户能看哪些行，请在数据集上用行级安全。
links:
- title: Trailhead：添加筛选仪表板的选择器
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
全局筛选器同时把一个条件应用到多个图表。它还省工作量：如果数据集有 2000 万行，筛选后剩 500 万行，每个图表要计算的更少。

1. 把筛选面板拖到页面上，按加号。
2. 选数据集，再选字段，例如客户名称和客户类型。
3. 在属性中隐藏标题，把每行筛选器数设为您实际使用的数量。
4. 设置字段、值和背景的颜色。

**锁定。** 您可以选一个值并锁定。查看者能看到筛选器但不能改。视频中随后删掉了面板，筛选仍然有效，只是看不见了。

隐藏的筛选器会产生以后没人解释得清的数字。如果用它，请写在文本组件里。也不要把它当作安全措施：人们不该看到的行，应该用安全谓词挡住。
