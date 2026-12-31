---
title: 在透镜中探索数据集
nav: 探索数据集
description: 打开数据集，更改度量、分组和拆分条形，只显示前三名并筛选行，全程不写代码。
lang: zh
section: explore-data
number: 2
slug: how-to-explore-a-dataset
icon: chart-bar
permalink: "/zh/explore-data/how-to-explore-a-dataset/"
video: G3NLtd5A1VM
start: 175.0
end: 335.3
moments:
- at: 175
  label: 打开数据集
- at: 200
  label: 更改度量
- at: 230
  label: 分组和拆分图表
- at: 257
  label: 撤销步骤
- at: 269
  label: 显示前三名
- at: 319
  label: 添加筛选器
questions:
- q: 如何在透镜中显示金额最高的 10 个客户？
  a: 把度量设为金额总和，按客户名称分组，从高到低排序，然后把查询限制设为 10。
- q: 筛选器和查询限制有什么区别？
  a: 筛选器在计算数字之前移除行。限制只裁剪显示的结果行数，所以效果取决于排序顺序。
snippets:
- title: 金额最高的三个客户
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
    q = order q by 'Total' desc;
    q = limit q 3;
---
在 Analytics Studio 中选中一个数据集，它会以透镜打开，只有一根统计全部行数的条形。如果新数据集没出现，请刷新页面。

从这里开始塑造您的问题：

- **度量**：选它的名称，把行数改为例如金额总和。还可以添加第二个。
- **分组**：为条形选一个字段，例如客户类型。
- **网格拆分（Trellis）**：把图表拆成多个小图，每种商机类型一个。
- **筛选器**：按维度、日期或度量只保留部分行。
- **查询限制**：只显示前几个结果。

撤销每次回退一步，所以放心尝试。

限制最容易引发错误。它在排序之后裁剪列表。金额从高到低排序，限制为三，得到最好的三个。反过来排序，得到最差的三个。完全不排序时，您看到的三个毫无意义。
