---
title: 在日期筛选器中混用年和天
description: 相对日期筛选器两端用同一单位。在仪表板 JSON 中编辑它，实现从某年年初到距今若干天。
lang: zh
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: 混用日期单位
icon: calendar-cog
permalink: "/zh/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: 日期筛选器提供什么
- at: 1310
  label: 它做不出的范围
- at: 1340
  label: 先建一个相似的筛选器
- at: 1356
  label: 修改 JSON 中的数字
- at: 1398
  label: 用您自己的日期测试
questions:
- q: 相对日期筛选器中 ["year", 0] 和 ["day", -30] 是什么意思？
  a: 第一个是当年，第二个是 30 天前的那一天。0 表示当前期间，负号往回，正号往后。
- q: 编辑 JSON 是混用日期单位的唯一办法吗？
  a: 不是。在 SAQL 中可以写从 "current year" 到 "30 days ago" 的范围。改 JSON 可以让查询保持紧凑形式。
snippets:
- title: JSON 筛选器中的两个数对
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: SAQL 中的同一范围
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: SAQL 指南：基于时间的筛选
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
在筛选窗口中使用相对日期时，两端通常用同一单位：年到年，季度到季度。唯一的例外是以今天结束的范围。您无法选择“从今年年初到 30 天前”。

不重写查询也能做到：

1. 创建一个查询，选最接近的筛选器，即当年至今。
2. 给查询起一个能再找到的名字。
3. 打开仪表板 JSON，搜索该名字。
4. 在筛选器中看到两个数对，各带一个单位和一个数字。0 表示当前。
5. 把第二个数字改为 -30，或把单位改为季度或月。
6. 选 Done，检查图表。

图表是空的不一定说明出错了。练习组织中的数据可能很旧，于是没有记录落在范围内。在查错之前先试一个更宽的范围。
