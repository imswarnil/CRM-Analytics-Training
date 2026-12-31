---
title: 创建查询并把它添加到图表组件
nav: 先查询，再图表
description: 用慢办法做一次仪表板图表：创建查询、命名、排序，然后拖到图表组件上。能看清两者如何连接。
lang: zh
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: "/zh/dashboards/how-to-add-your-first-chart/"
video: pBkGxhKw5p4
start: 832.3
end: 1006.5
moments:
- at: 832
  label: 为什么要用慢办法做一次
- at: 858
  label: 创建并命名查询
- at: 890
  label: 度量、分组和排序
- at: 929
  label: 拖入图表组件
- at: 942
  label: 把查询放到组件上
- at: 981
  label: 它如何响应其他组件
questions:
- q: 两个图表要以不同形状显示相同数字。要建两个查询吗？
  a: 不用。建一个查询，在两个组件中使用。加载更少，也只需改一处。
- q: 为什么应该亲自给每个查询命名？
  a: 真实仪表板有几十个查询。清楚的名字让您在编辑、链接或写绑定时知道查询做什么。
snippets:
- title: 按商机的金额，从高到低
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
---
添加图表有更快的办法，但请分两步做一次。之后您会更理解每个仪表板。

**查询**

1. 点击画布，在您的数据集上创建查询。
2. 起一个说明它做什么的名字，例如 "Amount by opportunity"。
3. 度量选金额总和，分组选商机名称。
4. 从高到低排序，按 Done。

**组件**

1. 把图表组件拖到画布上。它是空的。
2. 把查询拖到组件上。条形出现。

现在选中组件，看它查询的设置。它们决定三件事：全局筛选器是否作用于它、它是否与其他组件交换选择，以及用户能选一个条形还是多个。

当图表没有按预期响应时，先检查这些。
