---
title: 什么是比较表？
description: 比较表让您在仪表板中构建新度量，就像 Excel 公式。切换到它，克隆一列，并单独筛选某一列。
lang: zh
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: 开始做表
icon: columns-3
permalink: "/zh/compare-tables/what-is-a-compare-table/"
video: N9PnO2TVC1o
start: 4
end: 159
moments:
- at: 4
  label: 它的用途
- at: 41
  label: 示例：逐月变化
- at: 69
  label: 从按月金额开始
- at: 96
  label: 切换到比较表模式
- at: 121
  label: 克隆列或只筛选一列
questions:
- q: 什么时候用比较表而不是配方？
  a: 当结果取决于分组或用户的选择时用它，例如比率或按月变化。很多仪表板都需要的行级值应该放在配方里。
- q: 如何把今年和去年的销售额并排显示？
  a: 在比较表中克隆金额列。然后给第一列添加今年的列筛选器，给第二列添加去年的，再在第三列中相减。
---
有时仪表板需要一个数据集里没有的数字，而您又不能改数据。**比较表**让您在查询中计算它，很像电子表格里的公式。

示例是成交金额的逐月变化。先做基本部分：

1. 在数据集上创建一个查询。
2. 选金额总和作为度量。
3. 按结束日期的年和月分组。

普通度量菜单只提供求和、平均等基本函数。打开表格模式，选择 **Compare Table**。现在每一列的菜单有更多选项。

其中两个最重要。**Clone** 复制该列，您可以改副本并保留原列。**Add a filter** 只限制这一列，所以同一张表里今年和去年可以并排显示。

先克隆，再编辑副本。如果编辑唯一的那一列，您就丢掉了原本要比较的数字。
