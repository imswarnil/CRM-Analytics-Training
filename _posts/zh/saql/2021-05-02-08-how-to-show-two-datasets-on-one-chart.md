---
title: 用 SAQL cogroup 在一个图表上显示两个数据集
description: 把商机金额和个案数量放到一张图上。加载两个数据集，用 cogroup 按年和月匹配。
lang: zh
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: 两个数据集一张图
icon: blend
permalink: "/zh/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: 为什么一个查询需要两个数据集
- at: 1480
  label: cogroup 做什么
- at: 1537
  label: 两个数据集都在仪表板上
- at: 1578
  label: 按结束月份的商机
- at: 1628
  label: 按关闭月份的个案
- at: 1669
  label: 用新查询替换文本
questions:
- q: SAQL 中的 cogroup 做什么？
  a: 它按公共字段对两个或多个 stream 分组，再匹配这些分组。您可以在一个结果中使用它们全部的度量。
- q: cogroup 与数据库 join 有什么不同？
  a: join 是行对行匹配。cogroup 先对每个 stream 分组再匹配分组，所以只能投影分组所用的字段加聚合值。
- q: cogroup 中的字段必须同名吗？
  a: 不必。需要数据类型相同、字段数量相同，名称可以不同。
snippets:
- title: 按月的金额和个案
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: SAQL 指南：cogroup
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
一个仪表板上的两个图表可以使用两个数据集，不需要任何代码。一个图表带两者的度量则需要 SAQL。

示例显示每个月的商机金额总和与个案数量。

1. 在商机上做一个查询，按结束日期的年和月分组。
2. 在个案上做一个查询，用同样的方式分组。两个数据集都必须在仪表板上，查询才能一起使用它们。
3. 打开其中一个查询的 SAQL，用合并版本替换文本。
4. 运行它，选组合图。

`cogroup` 先分别对每个数据集分组，再匹配分组。可以显示分组所用的字段以及任何求和或计数。不在分组中的字段就不可用了。

检查名称。商机上的日期是 `CloseDate`，个案上是 `ClosedDate`。一个字母决定查询能否运行。`load` 中的数据集名称是 API 名称，不是标签。
