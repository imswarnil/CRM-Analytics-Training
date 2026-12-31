---
title: 数据流转换节点简明讲解
description: 各数据流节点的作用：sfdcDigest、digest、edgemart、append、augment、compute、flatten、filter、slice、update 和 register，以及何时使用。
lang: zh
section: dataflows
number: 3
slug: transformations-explained
nav: 全部转换节点
icon: shapes
permalink: "/zh/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: 数据集构建器
- at: 449
  label: sfdcDigest 读取 Salesforce 对象
- at: 550
  label: edgemart 加载现成数据集
- at: 570
  label: append 和 augment
- at: 616
  label: 计算字段的两种方式
- at: 645
  label: flatten、filter、slice、update、register
questions:
- q: append 和 augment 有什么区别？
  a: append 把一个来源的行放到另一个来源的行下面。augment 是查找：保留左侧来源的行，按键从右侧添加列。
- q: 在商机与客户的 augment 中，哪个是左侧来源？
  a: 商机。左侧来源决定保留哪些行，客户字段从右侧查找。
- q: 什么时候需要 edgemart 节点？
  a: 当数据流要读取已经存在的数据集时，例如由 CSV 文件或另一个数据流生成的数据集。
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: Trailhead：深入学习数据层
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**读取数据**
- `sfdcDigest` 读取 Salesforce 对象的字段。
- `digest` 读取从外部连接同步的对象。
- `edgemart` 加载已存在的数据集，例如 CSV 上传。

**组合**
- `append` 把行叠起来。
- `augment` 按键查找额外的列。明细记录放左边，所以商机在左、客户在右。

**改变**
- `computeExpression` 用同一行中的值生成字段。
- `computeRelative` 用其他行（例如前一行）生成字段。
- `dim2mea` 把维度变成度量。
- `flatten` 把层次结构写到一行里。
- `filter` 保留部分行，`sliceDataset` 删除或保留列，`update` 按查找替换值。

**保存**
- `sfdcRegister` 把结果写成数据集。

数据集构建器是一个快捷方式，替您写 digest、augment 和 register 节点。如果手工构建，别忘了 register 节点。没有它，工作在内存里完成然后丢失。
