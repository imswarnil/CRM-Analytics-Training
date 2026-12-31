---
title: 用预测线构建趋势微型图表
nav: 带投射的趋势
description: 做一个按月赢单的小时间线，精简到只剩线条，用预测线把过去结果与未来日期分开。
lang: zh
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/zh/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: 顶部的小图表
- at: 924
  label: Shift 把其他组件推开
- at: 949
  label: 按年和月分组
- at: 974
  label: 只保留赢单商机
- at: 989
  label: 选时间线图表
- at: 1018
  label: 去掉坐标轴和标题
- at: 1042
  label: 添加预测线
questions:
- q: 时间线图表中的预测线计算预测吗？
  a: 不计算。它只标出从哪一天起的值按未来方式绘制。要计算预测，请用 SAQL 中的 timeseries 语句。
- q: 微型图表里该放什么？
  a: 一个度量及其方向。去掉坐标轴、图例和网格线，并链接到带明细的仪表板。
snippets:
- title: 按月的赢单商机
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: Salesforce Developers：SAQL 中的 timeseries
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
微型图表是表示方向的小图。

1. 把图表拖到页面顶部。如果位置被占，拖动时按住 **Shift**，其他组件会让开。
2. 计数行数，按结束日期的年和月分组。
3. 筛选出赢单商机。
4. 选时间线图表。它把分组当作真实日期，所以月份显示正确。
5. 按 Done。然后去掉坐标轴标题和 y 轴上的一切。

**预测线**在 x 轴设置中。它取一个日期（默认今天），把其后的值用不同方式绘制。这里不做任何计算。图表只是表明后面的点还不是最终结果，例如结束日期在未来的交易。

如果打开后看不出变化，说明该日期在数据范围之外。视频中数据很旧，所以把日期往回挪了。
