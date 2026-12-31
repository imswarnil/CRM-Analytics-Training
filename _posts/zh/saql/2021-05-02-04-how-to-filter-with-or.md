---
title: 在 SAQL 筛选中把 AND 改成 OR
description: 设计器中添加的筛选器必须全部成立。切换到 SAQL，把两个条件括起来、中间写 or，再回到图表。
lang: zh
section: saql
number: 4
slug: how-to-filter-with-or
nav: 用 OR 筛选
icon: split
permalink: "/zh/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: 筛选器之间用 and 连接
- at: 694
  label: 打开 SAQL 模式
- at: 733
  label: 添加括号和 or
- at: 761
  label: 回到图表
questions:
- q: SAQL 中“或”的符号是什么？
  a: 两条竖线。也可以写单词 or。“与”用两个 & 符号或单词 and。
- q: 为什么要在 or 两边的条件外加括号？
  a: 没有括号，用 and 连接的某个条件可能只属于其中一边。括号确保例如日期筛选对两边都生效。
snippets:
- title: 今年的客户或新业务
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
在设计器中，一个查询的所有筛选器用 "and" 组合。用户可能提别的要求：是客户的账户，**或者**是新业务的交易。

这是最小的实用 SAQL 改动之一：

1. 通过点击构建带所有筛选器的图表。
2. 切换到 SAQL 模式。
3. 找到筛选行。把两个条件放进括号。
4. 把它们之间的词改为 `or`，或用 `||`。
5. 运行查询，回到图表。

如果查询有两列、各带筛选器，两处都要改。漏掉一处，两列统计的就是不同的东西，而没人发现。

把日期筛选器留在括号外。它在任何情况下都必须成立。

如果两个条件是关于同一字段的，这些都不需要。普通筛选器选多个值本身就意味着“其中之一”。
