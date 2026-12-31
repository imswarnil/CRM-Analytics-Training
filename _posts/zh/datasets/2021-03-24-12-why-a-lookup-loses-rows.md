---
title: 为什么查找会丢行
nav: 方向错误的查找
description: 查找只返回一个匹配。看看为什么从客户到商机会丢记录，以及哪些办法能把它们全部带回来。
lang: zh
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/zh/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: 需要带商机的客户
- at: 473
  label: 您期望的结果
- at: 517
  label: 查找实际返回什么
- at: 570
  label: 要遵循的规则
- at: 615
  label: 其他解决办法
questions:
- q: 您从 Account 查找 Opportunity，总金额偏低。为什么？
  a: 查找为每个客户只带回一个商机，其余丢掉。应从 Opportunity 开始，或在连接前按客户汇总商机。
- q: 如何在客户数据集上显示商机总金额？
  a: 在配方中先按 AccountId 聚合商机。结果每个客户一行，所以从 Account 查找恰好有一个匹配。
---
假设您有一份客户列表，有人想在旁边看到它们的商机。从客户向商机做查找看起来没错，运行也不报错。结果却是错的。

查找只返回单条匹配记录。有一个商机的客户没问题。有三个商机的客户只得到其中一个，另外两个无声消失。没有商机的客户留在列表中，字段为空。

所以遵循这条规则：从明细对象向它的父级查找。商机到客户可行，因为只有一个客户可找。客户到商机不行。

如果确实需要另一个方向，您有几种选择：

- 按客户聚合商机，然后查找合计。
- 需要值列表时使用多值查找。
- 保留两个数据集，在仪表板上连接，或在 SAQL 查询中混合。

查找前后比较总计。这一项检查就能发现这个错误。
