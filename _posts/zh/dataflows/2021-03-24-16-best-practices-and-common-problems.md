---
title: 数据流最佳实践与常见问题
description: 如何处理不同明细级别、用日历数据集补齐缺失日期，以及决定什么应放在数据流而不是仪表板。
lang: zh
section: dataflows
number: 16
slug: best-practices-and-common-problems
nav: 最佳实践
icon: badge-check
permalink: "/zh/dataflows/best-practices-and-common-problems/"
video: RMf50gmKnng
start: 1561.4
end: 1738.2
moments:
- at: 1561
  label: 不同明细级别的数据
- at: 1600
  label: 用日历补齐缺失日期
- at: 1640
  label: 选对节点
- at: 1670
  label: 在仪表板之前组合数据
- at: 1700
  label: 给每个数据集添加共享字段
- at: 1710
  label: 去哪里进一步阅读
questions:
- q: 配额按月，商机是单笔交易。怎么组合？
  a: 先把两者带到同一级别，例如按负责人和月份汇总商机。直接连接会让配额在每笔交易上重复，总计偏高。
- q: 折线图跳过没有销售的月份。怎么修？
  a: 在 SAQL 中用 fill() 补上缺失日期，或保留一个含每个日期的日历数据集，再把数据连接上去。
- q: 为什么给每个数据集添加地区、负责人这类字段？
  a: 连接数据源需要两个数据集都有的字段。有了共享字段，一个筛选器就能作用于所有图表，不需要绑定。
links:
- title: Trailhead：深入学习数据层
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**不同的明细级别。** 目标按月，交易按笔。直接连接时目标在每笔交易上重复。先把两者带到同一级别。配方有聚合步骤，比在数据流中容易。

**缺失日期。** 没有销售的月份在数据中不存在，所以图表跳过它。一个办法是做一个 CSV 文件，包含过去和未来几年的每一天。以它为左侧来源，把数据连接上去。SAQL 也有 `fill` 函数在图表中做同样的事。

三个好习惯：

1. 在仪表板之前组合数据。这样需要的 SAQL 更少。
2. 在数据流或配方中创建字段，让所有图表用同一规则。
3. 在所有数据集中放相同的查找字段，例如地区和负责人。这样在仪表板上点几下就能连接它们。

手边备着官方数据集成指南。它列出每个节点和设置。
