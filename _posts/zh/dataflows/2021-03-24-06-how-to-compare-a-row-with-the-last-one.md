---
title: computeRelative：把某行与上一行比较
description: computeRelative 读取同组的前一行、下一行或第一行。用它保存上次的阶段、上次的金额，以及两次快照间的变化。
lang: zh
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: computeRelative 做什么
icon: arrow-up-down
permalink: "/zh/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: 同一行还是跨行
- at: 1141
  label: 第一行、前一行、当前行和下一行
- at: 1170
  label: 常见用途
- at: 1206
  label: 我们要构建的字段
- at: 1239
  label: 上传快照文件
questions:
- q: computeExpression 和 computeRelative 有什么区别？
  a: computeExpression 使用同一行的字段。computeRelative 读取排序分组中其他行的同一字段，例如前一行或第一行。
- q: 举一个 computeRelative 的业务场景。
  a: 显示哪些交易倒退了。每个交易每月一行时，可以把上一阶段和金额存在当前值旁边，从而按变化筛选。
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
有些问题需要两行。这笔交易比上个月增长了吗？之前在哪个阶段？computeExpression 节点只看一行。computeRelative 节点能上下查看。

它有四个位置：当前行、前一行、下一行和组内第一行。没有“最后一行”，但可以反向排序得到。

在仪表板里可以用窗口函数做类似的事。区别是数据流把答案保存为普通列。之后可以按它筛选和分组。

练习使用一个小 CSV 文件。它保存同一批商机，几个月里每月一次，带当时的阶段和金额。我们用它构建三个字段：

1. 上一阶段。
2. 金额是增加、减少还是不变。
3. 变化百分比。

先把文件上传为数据集，等它创建完成。
