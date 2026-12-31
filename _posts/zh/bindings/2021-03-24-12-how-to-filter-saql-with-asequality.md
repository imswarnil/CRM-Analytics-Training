---
title: asEquality：在 SAQL 查询中绑定筛选器
description: 在 SAQL 查询中 asEquality 写出整个筛选条件：字段、运算符和选中值。了解它如何处理一个、多个或零个。
lang: zh
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: 过滤 SAQL 查询
icon: funnel
permalink: "/zh/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: SAQL 查询长得不同
- at: 1210
  label: SAQL 如何写筛选器
- at: 1238
  label: 字段名不在查询里
- at: 1256
  label: asEquality 写出条件
- at: 1288
  label: 分组和排序的类似函数
questions:
- q: asEquality 对一个值和多个值返回什么？
  a: 一个值时写 field == value。列表时用 in 运算符带上所有值。
- q: 没选任何行时 asEquality 做什么？
  a: 写一个接受一切的条件，所以查询不过滤。如果选了行而其值为 null，则按 is null 过滤。
- q: 哪个函数绑定 SAQL 查询的 group by？
  a: asGrouping。它按 SAQL 需要的形式写一个字段，或方括号内的多个字段。
snippets:
- title: 按每个选中阶段过滤
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: 筛选器变成什么
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: 筛选器交互
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
在 SAQL 中筛选器是一句话：`filter q by` 字段、运算符和值。绑定得写出这句话，所以 `asObject` 在这里帮不上。

`asEquality("StageName")` 替您完成。您把字段名作为参数给它。函数添加运算符并把值放成正确形式。所以绑定之外的查询里看不到字段名，初见有点怪。

它写什么取决于数据：

- 来自 `cell` 的一个值：字段等于值
- 来自 `column` 的列表：字段在列表中
- 无选择：让每行通过的条件

SAQL 的其他部分有同类函数：`asGrouping`、`asOrder`、`asProjection`、`asRange` 和 `asDateRange`。

参数是您要过滤的查询中的字段。它可能与源查询中的字段名不同，所以复制绑定时两个名称都要查。
