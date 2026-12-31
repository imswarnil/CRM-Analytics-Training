---
title: 查看报表分析与上次相比有什么变化
nav: 查看变化
description: 刷新报表分析，看看赢单率怎么变、哪些列的影响变强或变弱，以及如何回到较早的版本。
lang: zh
section: analyze-reports
number: 3
slug: what-changed-since-last-time
icon: history
permalink: "/zh/analyze-reports/what-changed-since-last-time/"
video: TAsGCH0nJYM
start: 237
end: 322
moments:
- at: 237
  label: 洞察能给您什么
- at: 249
  label: 报表变化时刷新
- at: 273
  label: 打开“变化内容”视图
- at: 298
  label: 比较较早的版本
questions:
- q: 刷新后赢单率上升了。如何找出原因？
  a: 打开 what changed 视图。看看哪些列与结果的关联变强或变弱，以及数据行的构成自上次运行后是否改变。
- q: 什么时候应该从报表分析升级到完整的 Einstein Discovery 模型？
  a: 当您想给新记录打分、在页面上显示预测，或合并多个来源的数据时。报表分析只解释您现有的行。
links:
- title: Trailhead：发现报表中的新洞察
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
报表每天都在变，所以旧的分析会过时。刷新它，面板会把新的运行结果与上一次比较。在示例中，赢单率上升了 1.64。

点击概览，打开 **what changed** 视图。对于每一列，它会显示：

- 它与结果的关联变强了还是变弱了
- 数据变化方面的警报
- 现在哪些值对结果的帮助或伤害更大

视频说，只要目标不变，最多可以回看 25 个较早的版本。换一个目标就开始新的历史，所以对于要长期跟踪的每个问题，请各保留一个分析。

一个实用的做法：在每月销售回顾之前刷新一次，把两个最大的变化带到会上。

小报表要小心。如果自上次运行以来只有几笔交易结束，一两个百分点的变化可能只是偶然。另外检查一下有没有人改过报表筛选器。
