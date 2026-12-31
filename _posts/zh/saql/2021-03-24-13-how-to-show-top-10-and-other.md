---
title: SAQL 用 offset 和 union 做前 10 名加 Other
description: 显示最大的十个客户，其余放进一个叫 Other 的条形。第一部分用 limit，其余用 offset，再用 union 合并。
lang: zh
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: 前 10 加 Other
icon: trophy
permalink: "/zh/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 问题：前十名和其余
- at: 743
  label: 第一部分：limit 10
- at: 768
  label: 只加载数据集一次
- at: 809
  label: 第二部分：offset 10
- at: 862
  label: 把其余归入 Other
- at: 911
  label: 合并两部分并画图
questions:
- q: order、offset 和 limit 按什么顺序出现？
  a: 先 order，再 offset，最后 limit。没有排序的 offset 毫无意义，因为跳过的可能是任意行。
- q: 为什么没有 "Other" 的前 10 图表有时会误导？
  a: 用户看不到缺了多少。这十个客户可能是业务的大部分，也可能只是一小部分。
- q: group by all 做什么？
  a: 它把所有行放进一个组，所以聚合返回总计的单独一行。
snippets:
- title: 十个最大客户与 Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: SAQL 指南：offset
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
前十名图表把其余业务藏起来了。再加一根 "Other" 条形，就能看出剩下的部分有多大。

1. 只加载数据集一次，给那个 stream 单独命名。
2. **第一部分。** 按客户分组，对金额求和，从高到低排序，用 `limit` 取十行。
3. **第二部分。** 做同样的分组和排序，但用 `offset` 跳过前十行。
4. 把剩下的归为一组，叫 "Other"。
5. 用 `union` 合并两部分。

两部分必须使用相同的排序。否则某个客户可能同时出现在前十和 "Other" 中，或两边都没有。

字段名也必须相同，否则 `union` 无法对齐。

测试 offset 很简单：设为 9，第十个客户应出现在其余部分的首位。改回 10，它就消失了。
