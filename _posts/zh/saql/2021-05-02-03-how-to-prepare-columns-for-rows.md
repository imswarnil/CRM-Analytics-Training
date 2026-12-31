---
title: 把列变成行：先准备查询
description: 去年和今年分在两列，无法按年份分组。在比较表中把两者做出来，得到干净的 SAQL，准备转成行。
lang: zh
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: 两年，两列
icon: columns-2
permalink: "/zh/saql/how-to-prepare-columns-for-rows/"
video: jBpda8PQX58
start: 337.1
end: 671.4
moments:
- at: 337
  label: 两个度量，没有年份字段
- at: 404
  label: 我们想要的结构
- at: 431
  label: 电子表格中的示例
- at: 537
  label: 在比较表中开始查询
- at: 591
  label: 筛选器和克隆列
- at: 639
  label: 给列命名
questions:
- q: 为什么要在查询中把列变成行？
  a: 当每个期间是单独一列时，就没有表示期间的字段。在期间成为某一列中的值之前，无法按它分组、着色或筛选。
- q: 为什么打开 SAQL 之前要给比较表的列起清楚的名字？
  a: 这些名字会成为查询中的别名。编辑文本时，Last_Year 比 A 或 B 容易看得多。
snippets:
- title: 两种结构
  lang: text
  code: |
    now:   Type       2018   2019
           Customer   5000   10000

    goal:  Type       Year   Amount
           Customer   2018   5000
           Customer   2019   10000
---
比较表可以把去年和今年并排显示。但它们是两个独立的度量，表里没有任何东西表示“年份”。您无法把年份放到坐标轴上。

目标是另一种结构：一列年份、一列金额、每年一行。在电子表格里这叫转置或逆透视（unpivot）。

先让比较表写出基础：

1. 创建一个带金额总和、不分组的查询。
2. 切换到比较表。
3. 添加列筛选器：客户类型、商机类型，以及上一年的结束日期。
4. 克隆该列，只把日期筛选器改为当年。
5. 把列重命名为去年和今年。

请在打开 SAQL 之前重命名。名字会进入查询，下一步会用到。如果用 A、B 这样的字母，很容易用错。
