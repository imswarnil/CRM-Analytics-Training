---
title: 为什么我的仪表板很慢？
description: 查询过多、绑定和列表筛选器会让仪表板变慢。了解打开时运行什么，以及让它加载更快的五个改动。
lang: zh
section: performance
number: 1
slug: why-is-my-dashboard-slow
nav: 仪表板为什么慢
icon: gauge
permalink: "/zh/performance/why-is-my-dashboard-slow/"
video: 7GnANeEAS60
start: 29.5
end: 168.2
moments:
- at: 29
  label: 仪表板打开时运行什么
- at: 67
  label: 网络、电脑和浏览器
- at: 104
  label: 减少查询数量
- at: 122
  label: 把仪表板拆成多个页面
- at: 136
  label: 带初始值的列表筛选器
- at: 155
  label: 先用全局筛选器，再考虑绑定
questions:
- q: 一个仪表板打开要 20 秒。您先改什么？
  a: 找出最慢的查询，然后减少同时运行的数量：合并只有度量不同的查询，把图表移到其他页面，用分面联动或连接数据源代替绑定。
- q: 为什么页面能让仪表板更快？
  a: 只需运行屏幕上这一页的查询。其他查询等到用户打开对应页面时才运行。
- q: 为什么绑定会让仪表板变慢？
  a: 绑定需要先拿到另一个查询的结果，所以查询要互相等待，不能并行运行。
snippets:
- title: 一个查询供三个数字组件使用
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
- title: Trailhead：高级仪表板技巧
  url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
仪表板打开时，很多事情同时发生。每个图表、数字和列表都有一个查询。绑定要等其他查询的结果。Apex 步骤要调用代码并等待返回。网络慢或电脑旧还会雪上加霜。

下面这些改动通常最有帮助：

1. **共享查询。** 如果您要显示总金额、平均金额和交易数量，就用一个带三个度量的查询，让三个组件都从它读取。
2. **使用页面。** 只有屏幕上的那一页需要运行查询。
3. **限制列表筛选器。** 每个列表都需要自己的查询。带初始值的列表会让其他查询等待这个值。
4. **优先用全局筛选器。** 它们在其他工作开始前就缩小了数据范围。
5. **能不用绑定就不用。** 分面联动在一个数据集内起作用，连接数据源则在两个数据集之间起作用。

不要只在自己的笔记本上判断速度。请使用仪表板的人在他自己的电脑和网络上打开试试。
