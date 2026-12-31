---
title: 用 case 按阶段顺序排序
description: 在比较表中用 case 语句给每个销售阶段一个编号，按该列排序并隐藏它，让图表遵循销售流程。
lang: zh
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: 自定义排序顺序
icon: arrow-down-narrow-wide
permalink: "/zh/compare-tables/how-to-sort-in-your-own-order/"
video: N9PnO2TVC1o
start: 500.7
end: 858.1
moments:
- at: 500
  label: 阶段顺序的问题
- at: 531
  label: 按阶段分组并克隆计数
- at: 595
  label: case 语句怎么写
- at: 634
  label: 给每个阶段编号
- at: 702
  label: 字段和值的引号
- at: 727
  label: 按新列排序并隐藏
- at: 789
  label: 配方、SAQL 还是比较表？
questions:
- q: 如何按销售阶段排序，而不是按名称或金额？
  a: 在比较表中用 case 语句或在配方中创建一个数字顺序列。按它排序，然后隐藏。
- q: 什么时候应该在配方中建排序顺序？
  a: 当多个仪表板需要它时。列表在一个地方维护，新阶段只需添加一次。单个图表用比较表就行。
- q: 在 SAQL 中，单引号和双引号有什么区别？
  a: 单引号括字段名，双引号括文本值。数字不加引号。
snippets:
- title: 隐藏的排序列
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then 1
      when 'StageName' == "Perception Analysis" then 2
      when 'StageName' == "Closed Won" then 3
      when 'StageName' == "Closed Lost" then 4
      else 5
    end
---
图表可以按度量或按字母顺序排序。销售阶段两者都不需要：它们应该遵循销售流程。如果配方里没有准备顺序，比较表中的一个隐藏列可以解决。

1. 创建一个按阶段分组、带行计数的查询。
2. 去掉所有排序，切换到 **Compare Table**，克隆计数。
3. 编辑副本，命名为 Hidden Order。
4. 写一个给每个阶段编号的 `case` 语句。
5. 应用，然后按该列升序排序。
6. 隐藏该列，回到条形图。顺序保持不变。

字段名用单引号，文本值用双引号。每个 `case` 都用 `end` 结束。

漏掉的阶段会落到 `else`，所以所有漏掉的阶段得到同一个编号，顺序不明。如果多个仪表板需要这个顺序，请在配方中构建。
