---
title: 连接数据源（Connect Data Sources）
description: 按共享字段（例如行业）把两个数据集关联起来，让点击一个图表也筛选另一个。每个字段需要一个连接。
lang: zh
section: connect-datasets
number: 2
slug: how-to-create-a-connection
nav: 创建连接
icon: cable
permalink: "/zh/connect-datasets/how-to-create-a-connection/"
video: ohWr_sTvH3c
start: 230.7
end: 364.9
moments:
- at: 230
  label: 打开 Connect Data Sources
- at: 249
  label: 行业匹配行业
- at: 279
  label: 测试连接
- at: 300
  label: 每个字段都需要自己的连接
- at: 338
  label: 为什么共享字段重要
questions:
- q: 不写代码，怎么让点击筛选另一个数据集的图表？
  a: 在编辑模式下打开 Connect Data Sources，在两个数据集的匹配字段之间创建连接。之后对该字段的选择会同时筛选两者。
- q: 您按行业连接了两个数据集，但点击商机名称没有反应。为什么？
  a: 一个连接只覆盖您选的那个字段。请再创建一个连接，匹配两个数据集中的商机名称。
- q: 连接存在，但点击后第二个图表变空了。可能哪里有问题？
  a: 值不完全匹配，例如拼写或标签不同，或者没有匹配的数据。请比较两个数据集中该字段的值。
---
**Connect Data Sources** 告诉仪表板：一个数据集中的某个字段与另一个数据集中的某个字段是同一个意思。

1. 在编辑模式下打开仪表板菜单，选择 **Connect Data Sources**。
2. 新建一个连接，用字段名命名，例如 Industry。
3. 选第一个数据集和它的行业字段。
4. 选第二个数据集和它的行业字段。顺序无所谓，还可以添加更多数据集。
5. 保存、关闭，在查看模式下测试。

点击 Energy，现在产品图表也变了。

然后点击一个商机名称，产品图表纹丝不动。每个字段都需要自己的连接。回去为商机名称创建一个，并对用户点击的其他字段也这样做。

这之所以可行，是因为产品数据集里已经包含客户和商机字段。如果一边缺少某个字段，就没有东西可连接，必须先在配方中添加。
