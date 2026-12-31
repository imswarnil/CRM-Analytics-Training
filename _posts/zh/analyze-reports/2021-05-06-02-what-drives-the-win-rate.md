---
title: 在 Salesforce 报表中找出影响赢单率的因素
nav: 提高赢单率
description: 创建一个带目标的分析，看看哪些列最重要，并比较交易金额和地区，了解赢单率在哪里上升或下降。
lang: zh
section: analyze-reports
number: 2
slug: what-drives-the-win-rate
icon: target
permalink: "/zh/analyze-reports/what-drives-the-win-rate/"
video: TAsGCH0nJYM
start: 124.5
end: 254.2
moments:
- at: 124
  label: 创建新分析
- at: 136
  label: 哪些列可以作为目标
- at: 156
  label: 平均赢单率和重要的列
- at: 169
  label: 小额交易表现更好
- at: 193
  label: 比较地区
questions:
- q: 在报表分析中，可以选哪些列作为目标？
  a: 一个数字，或只有两个值的列，例如赢单和丢单。然后您选择把它最大化还是最小化。
- q: 为什么赢单率分析应该排除未结商机？
  a: 它们还没有结果。如果把它们算作未赢单，平均值会偏低，洞察描述的也是尚未结束的交易。
links:
- title: Trailhead：发现报表中的新洞察
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
出现频率分析告诉您什么是常见的。要了解什么带来赢单，请再创建一个分析。

1. 点击面板中的主页图标，创建新分析。
2. 选择列，这里是赢单或丢单，并将其最大化。
3. 查看概览。这份报表的平均赢单率是 22.6%。
4. 查看哪些列与结果关联最强。这里是商机金额。

点击金额查看详情。小额交易赢得更频繁。对于 5,000 美元以下的交易，当销售阶段持续大约 11 到 16 天、并且交易来自电话销售时，结果最好。

然后返回，选择地区。Midwest 高于平均值，Southwest 远低于平均值。点击 Southwest，看看还有哪些列与这个差结果相伴。

运行之前，把报表筛选为已结束的交易。同时删掉已经透露答案的列，例如阶段。否则排第一的洞察只会告诉您：成交赢单的交易是赢单的。
