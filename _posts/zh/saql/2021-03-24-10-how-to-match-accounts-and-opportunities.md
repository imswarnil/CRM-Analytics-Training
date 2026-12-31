---
title: 没有商机的客户：用 SAQL 匹配
description: 哪些客户没有商机？用 left cogroup 匹配客户和商机。没有对应项的客户显示空值。
lang: zh
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: 匹配并看缺口
icon: unplug
permalink: "/zh/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: 关于缺失内容的问题
- at: 40
  label: 配方还是查询？
- at: 77
  label: 准备两个查询
- at: 134
  label: 检查数据集和字段名
- at: 221
  label: 编写 left cogroup
- at: 262
  label: 读懂空值
questions:
- q: 什么时候应该在配方而不是 SAQL 中找出没有商机的客户？
  a: 当数据集非常大或很多仪表板需要这个答案时。配方计算一次，仪表板只按标记筛选。
- q: 为什么客户必须在这个 cogroup 的左侧？
  a: left cogroup 保留第一个 stream 的每个分组。客户正是您要保留的，即使它们没有匹配。
snippets:
- title: 每个客户及其匹配
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: SAQL 指南：cogroup
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
“给我看所有没有商机的客户”是常见需求，也很难做，因为您要的是不存在的记录。基于商机的普通图表显示不了它们。

思路是匹配两个列表，看缺口：

1. 在仪表板上放一个客户查询和一个商机查询，都按客户名称。
2. 在 SAQL 中加载两个数据集。
3. 使用带 `left` 的 `cogroup`，让每个客户都保留，无论有没有匹配。
4. 显示两边的客户名称和一个计数。

有交易的客户两列都有名称。其他客户第二列为 null。它们就是您要找的客户。

运行前检查名称。一个组织里可能同时存在 `opportunity` 和 `opportunities`，客户字段可能叫 `Account.Name` 或 `AccountId.Name`。

如果有几千万行，请在配方中做，而不是每次页面加载时做。
