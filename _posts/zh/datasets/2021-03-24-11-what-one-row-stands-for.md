---
title: 数据集粒度：一行代表什么
nav: 什么是粒度？
description: 粒度就是数据集中单独一行代表什么。学会选择它、用查找保持它，并通过比较两个计数来检验。
lang: zh
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/zh/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: 数据集讲什么
- at: 164
  label: 一行，一个商机
- at: 204
  label: 进 1,000 行，出 1,000 行
- at: 286
  label: 找出陌生数据集的粒度
- at: 350
  label: 在透镜中检查
questions:
- q: 数据集的粒度是什么？
  a: 就是一行代表什么，例如一个商机或一个商机产品。它决定哪些计数和求和可信。
- q: 您收到一个没有文档的数据集。如何找出它的粒度？
  a: 把行数与您怀疑的 ID 的唯一计数做比较。两者相等且没有空 ID，那个 ID 就是粒度。如果行数多于 ID 数，行有重复。
snippets:
- title: 把行数与唯一商机 ID 比较
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
粒度回答一个问题：这里的单独一行是什么？在商机数据集中是一个商机。在个案数据集中是一个个案。

选根对象时就确定了粒度。查找会保持它。如果进入 1,000 个商机并查找其客户和负责人，出来仍是 1,000 行，只是更宽。添加以后链接数据集时需要的父级字段。

当别人给您一个没有说明的数据集时，这样检验：

1. 在透镜中打开它，读行数。
2. 把度量改为您怀疑的 ID 的唯一计数。
3. 比较两个数字。

如果两者都是 674，每行是一个单独的商机，金额总和可以放心报告。如果行数多于 ID 数，某些商机出现多次，总和偏高。

把粒度写进数据集的说明里。这是下一个人最先问的问题。
