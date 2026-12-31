---
title: SAQL cogroup：inner、left、right 还是 full？
description: 有些月份有交易没个案，有些只有个案。选对 cogroup 类型，用 coalesce 让任何月份都不丢名称或值。
lang: zh
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: left、right 或 full
icon: git-compare
permalink: "/zh/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: 按年和月匹配
- at: 1754
  label: 缺月份的示例
- at: 1793
  label: full 保留每个月
- at: 1824
  label: 投影的日期决定结果
- at: 1884
  label: 运行并使用组合图
- at: 1946
  label: 两个图表就够了
questions:
- q: 不带 left、right 或 full 的 cogroup 得到什么？
  a: 内连接 cogroup。只保留两个 stream 中都存在的分组，其他丢弃。
- q: full cogroup 之后，有些行没有月份。为什么？
  a: 您从某一个 stream 投影了月份，而这些分组只存在于另一个中。用 coalesce 从有月份的那个 stream 取。
snippets:
- title: 保留两边的每个月
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: SAQL 指南：cogroup
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
两个数据集很少有完全相同的月份。想象一下：交易在 1 月到 4 月，个案在 3 月到 6 月。第一个字段后面的词决定您保留什么：

- 什么都不写：只有 3 月和 4 月，即两边都有的月份
- **left**：第一个数据集的所有月份
- **right**：第二个数据集的所有月份
- **full**：全部六个月

然后是人们常忘的第二个选择：显示哪个日期。示例用了 `full`，但月份只取自商机。那些只有个案的月份就没有自己的日期。如果想让六个月都在坐标轴上，用 `coalesce` 从任一边取月份。

缺失的总和是 null。如果零是诚实的答案，那里也用 `coalesce`。

真的需要一张图吗？上下两个图表讲的是同一个故事，不需要 SAQL，而且各自可以有自己的筛选器。
