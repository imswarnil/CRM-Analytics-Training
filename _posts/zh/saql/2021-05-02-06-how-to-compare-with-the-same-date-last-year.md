---
title: SAQL：年初至今与去年同期对比
description: 把今年至今与去年相同的天数比较。让设计器写出两个日期筛选器，再在 SAQL 中改一个结束日期。
lang: zh
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: 去年同期
icon: calendar-check
permalink: "/zh/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: 筛选器背后的问题
- at: 1136
  label: 比较表中的两列
- at: 1165
  label: 今年至今
- at: 1181
  label: 为去年克隆一列
- at: 1216
  label: 在 SAQL 中改结束日期
questions:
- q: 为什么把年初至今和去年全年比较会误导人？
  a: 去年有十二个月，而今年只过了其中一部分。即使销售在增长，看起来也像在下降。
- q: 在 SAQL 中如何写去年到同一天为止？
  a: 使用从 "1 year ago" 到 "current day - 1 year" 的范围。第一部分表示上一个日历年的开始。
snippets:
- title: 今年至今与去年同一段时间
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: SAQL 指南：基于时间的筛选
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
“我们比去年领先吗？”只有在两边覆盖的天数相同时，这个问题才公平。日期筛选器能给您今年到今天，但去年的同一段需要一个小改动。

1. 在比较表中从金额总和开始。
2. 按结束日期筛选第一列，从当年到今天。
3. 克隆它，把副本的筛选器设为上一年。这只是一个样板。
4. 给两列起清楚的名字。
5. 打开 SAQL，看第二个日期范围。它从 "1 year ago" 到 "1 year ago"，也就是整个去年。
6. 把结束改为 `current day - 1 year`，运行查询。

相对日期会自己移动，所以明天图表仍然正确。

在这些范围里，"1 year ago" 表示整个日历年。用 `current day - 1 year` 才得到确切的那一天。
