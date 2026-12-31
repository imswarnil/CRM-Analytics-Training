---
title: 用数据流每天给数据集做快照
description: Salesforce 只显示当天的值。用单独的定时数据流把每日数据集追加到趋势数据集，就能报告历史。
lang: zh
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: 每日数据集快照
icon: camera
permalink: "/zh/dataflows/how-to-take-a-daily-snapshot/"
video: RMf50gmKnng
start: 579.1
end: 926.1
moments:
- at: 579
  label: 思路和更简单的选项
- at: 624
  label: 为什么用单独的数据流
- at: 667
  label: 首次运行：复制一次数据集
- at: 771
  label: 加载趋势数据集
- at: 799
  label: 把今天的行追加到历史
- at: 839
  label: 更新、安排计划，但不要运行
- at: 909
  label: 快照模板应用
questions:
- q: 如何展示每月第一天的销售管道是什么样？
  a: 按计划保存管道快照，每行带日期，追加到历史数据集。然后按快照日期对图表分组。
- q: 为什么快照数据流应与主数据流分开？
  a: 主数据流一天可能运行多次，每次运行都会多加一份。单独的数据流只按您要做快照的频率运行。
- q: 每日快照要注意什么风险？
  a: 行数。100,000 行的数据集每天保存，一年会超过 3600 万行。只保留需要的字段和行，或改为每周保存。
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
数据集每次运行都会被替换，所以昨天就没了。要看趋势，必须每天保存一份副本。

**一次性设置**
1. 新建一个只做快照的数据流。
2. 用 edgemart 节点加载每日数据集，以新名称注册，例如 "Pipeline Trended"。运行它。这会创建历史数据集。

**然后修改它**
3. 添加第二个加载历史数据集的 edgemart 节点。
4. 把每日行 append 到历史上。
5. 让 register 节点指向 append，使结果覆盖保存到历史。
6. 更新并安排计划。现在不要运行，否则今天会存两遍。

历史每次增长一整份副本。

给每日行添加快照日期字段。没有它就无法区分各份副本。

Create App 下还有一个快照模板应用，会替您构建这些。先试试它。
