---
title: 用仪表盘图显示本季度金额
nav: 本季度仪表盘
description: 用相对日期把一个查询筛选到当前季度，把总计显示为仪表盘图，并学会三种打开查询进行编辑的方法。
lang: zh
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/zh/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: 当前季度的总计
- at: 1435
  label: 不分组的金额总和
- at: 1447
  label: 日期筛选选项
- at: 1476
  label: 选当前季度
- at: 1489
  label: 编辑查询的三种方法
- at: 1520
  label: 切换为仪表盘图
questions:
- q: 绝对日期筛选和相对日期筛选有什么区别？
  a: 绝对筛选日期固定，要手动改。相对筛选（例如当前季度）随日历向前移动。
- q: 什么时候仪表盘图比纯数字好？
  a: 当有目标或范围可比较时。没有的话，数字组件用更少空间表达同样的意思。
snippets:
- title: 当前季度的总金额
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
经理常常先问一个数字：本季度有多少？

1. 添加图表组件并打开其查询。命名为 "Current quarter amount"。
2. 用金额总和，去掉分组，只剩一个总计。
3. 添加结束日期筛选器，从列表中选 **current quarter**。
4. 按 Done。

日期筛选有几种。现成期间和相对日期随日历移动。绝对日期固定不动。

用单个条形显示总计很差。再次打开查询，看建议图表，选仪表盘图。添加标题和深色主题。

有三种方式回到查询：双击组件、使用其编辑选项，或在画布上的列表中找到查询。

如果结果为空，在怀疑筛选器之前先看看数据。练习数据集常常是几年前的，当前季度没有任何交易。
