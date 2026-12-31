---
title: 左连接、右连接和全外连接比较
nav: 左、右、全连接
description: 用同样的四个商机和三个个案，看看左连接、右连接和全外连接各保留和重复哪些记录。
lang: zh
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/zh/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: 左连接保留左侧
- at: 1248
  label: 匹配仍会重复
- at: 1278
  label: 从另一侧看右连接
- at: 1310
  label: 全外连接保留全部
- at: 1351
  label: 图表中的额外工作
questions:
- q: 左连接和全外连接有什么区别？
  a: 左连接保留左侧所有行，右侧只保留匹配的。全外连接还保留右侧没有匹配的行。
- q: 左连接返回的行能比左表多吗？
  a: 能。如果左侧某个键匹配右侧多行，左侧的行会为每个匹配重复一次。
links:
- title: Ateko：CRM Analytics 连接新手指南
  url: https://cloudkettle.com/?p=17023
---
这三种连接类型的区别在于保留哪些不匹配的记录。示例与前面相同：四个商机、三个个案，只有客户 1 在两边都有。

- **左连接**：四个商机都保留。客户 1 的两个商机因两个个案各出现两次，所以得到六行。没有个案的两个，个案字段为空。
- **右连接**：三个个案都保留。得到五行：四个配对和那个没有商机的个案。
- **全外连接**：什么都不丢。得到七行：四个配对、两个没有个案的商机和一个没有商机的个案。

右连接等于把两个输入对调的左连接。很多团队只用左连接，因为更易读。

“保留所有记录”不等于“每条记录只保留一次”。每种版本中客户 1 上的配对都会重复，所以直接对金额求和会偏高。做图表的人必须知道这一点。
