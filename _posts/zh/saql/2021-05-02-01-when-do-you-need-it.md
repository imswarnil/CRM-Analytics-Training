---
title: 什么时候需要 SAQL？
description: SAQL 是每个 CRM Analytics 图表背后的查询语言。先尽量用比较表完成，只对剩下的部分写 SAQL。
lang: zh
section: saql
number: 1
slug: when-do-you-need-it
nav: 何时写 SAQL
icon: lightbulb
permalink: "/zh/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: SAQL 是什么
- at: 28
  label: 先看比较表
- at: 70
  label: 累计值、排名和变化
- at: 125
  label: 查询在哪里运行
- at: 155
  label: 这几个字母代表什么
questions:
- q: 写 SAQL 之前您先试什么？
  a: 先试普通图表，再试带公式和列筛选器的比较表。如果该值属于单条记录行且很多仪表板需要它，就在配方中构建。
- q: SAQL 查询在哪里运行？
  a: 当透镜或仪表板请求数据时，在 CRM Analytics 查询引擎中运行。它不改变数据集。
snippets:
- title: 一个简单条形图在 SAQL 中的样子
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: SAQL 指南：编写第一个查询
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL 是 Salesforce Analytics Query Language 的缩写。您点击构建的每个图表在后台都变成 SAQL。自己写它，就是修改那段文本。

写之前一步一步来：

1. 普通图表能回答这个问题吗？
2. 如果不能，**比较表**能吗？它有累计值、排名、相对上一期间的变化、滑动窗口，以及每列单独的筛选器。
3. 这个值是否应该成为数据集中的字段，在配方里生成？
4. 如果答案仍是否定的，再用 SAQL。

即使这样，也从比较表开始。把能做的列和筛选器做好，然后打开 SAQL 视图。您免费得到正确的字段名和日期筛选器，只需改最后一部分。

每次有人打开或筛选仪表板，查询都会再运行。对所有人结果相同的繁重计算，最好在数据加载时做一次。
