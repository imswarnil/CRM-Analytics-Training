---
title: 用 SAQL 列出没有商机的客户
description: 对匹配后的列表按 is null 筛选，去掉辅助列并核对结果。如今 anti join 用更少的行得到同样的列表。
lang: zh
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: 只留缺口
icon: filter-x
permalink: "/zh/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: 按 is null 筛选
- at: 335
  label: 或按计数为零筛选
- at: 364
  label: 删除辅助列
- at: 414
  label: 放到仪表板上
- at: 444
  label: 与另一个列表比较
questions:
- q: SAQL 中的 anti join 做什么？
  a: 它返回第一个 stream 中在第二个里没有匹配的行。semi join 相反，只返回有匹配的行。
- q: 为什么对空客户名称的筛选不能放在 foreach 之前？
  a: null 要在两个 stream 匹配并投影之后才出现。在那之前没有这样的列可筛选。
- q: 在 SAQL 中如何判断空值？
  a: 用 is null 和 is not null。用 == 比较不起作用，因为 null 无法比较。
snippets:
- title: 视频中的做法
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 如今更短：anti join
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: SAQL 指南：semi 和 anti join
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
匹配后的列表中，每个没有商机的客户都有一个 null。两行就能完成任务。

1. 用 `is null` **筛选**已完成的行。只剩下没有匹配的客户。
2. 不带辅助列**重新投影**。判断时需要它，但现在它在每一行都是空的。

您也可以统计商机数量，保留计数为零的行。选您觉得更易读的版本。

然后核对答案。在旁边放第二个图表，列出确实有商机的客户。任何名称都不应同时出现在两边。这只要一分钟，却能发现写错的字段名，否则它会让所有客户都进入列表。

SAQL 现在有一个视频里没有的更短写法：带 `anti` 的 `join`。它返回第一个 stream 中在第二个里没有对应项的行。请按记录 ID 使用，因为两个客户可能同名。
