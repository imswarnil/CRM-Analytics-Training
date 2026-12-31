---
title: 链接到另一个仪表板还是用绑定？
description: 当字段只存在于一个数据集时，Connect Data Sources 无能为力。链接到第二个仪表板看明细，必须留在当前页就写绑定。
lang: zh
section: connect-datasets
number: 4
slug: link-or-binding
nav: 链接还是绑定
icon: git-branch
permalink: "/zh/connect-datasets/link-or-binding/"
video: ohWr_sTvH3c
start: 511.9
end: 674.7
moments:
- at: 511
  label: 当连接不够用时
- at: 528
  label: 问问仪表板讲什么
- at: 541
  label: 添加指向产品仪表板的链接
- at: 576
  label: 字段必须在两个数据集中
- at: 603
  label: 绑定是进阶方式
- at: 642
  label: 哪个仪表板回答这个问题
questions:
- q: 什么时候用绑定而不是 Connect Data Sources？
  a: 当交互不只是匹配两个数据集中的相同字段时。例如改变分组或度量，或把一个查询的结果用作另一个查询的筛选器。
- q: 为什么点击产品系列不能通过连接筛选商机图表？
  a: 产品系列属于产品行，而不属于商机。商机数据集没有这个字段，所以没有可匹配的东西。
- q: 大量使用绑定的代价是什么？
  a: 它们写在仪表板代码里，管理员很难看到或修改，查询改名还可能让它们失效。标准设置或链接能做到时，就用它们。
snippets:
- title: 用另一个查询中的选择筛选某个查询
  lang: saql
  code: |
    q = load "OpportunityProducts";
    q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
    q = group q by 'Product_Family';
    q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
    q = order q by 'Total' desc;
---
到目前为止的连接是单向的：选一个商机字段，产品跟着变。然后有用户想反过来，点击一个产品系列，筛选其他所有内容。**Connect Data Sources** 做不到，因为商机数据集没有产品系列。产品是比商机更细的层级。

您有两个选择。

**链接到另一个仪表板。** 添加一个名为 Go to products 的链接组件，指向基于产品数据集的仪表板。那个数据集也有行业、州和名称，所以它的图表全都互相筛选。管理员不用写代码就能维护。

**写一个绑定。** 绑定把一个查询中的选择或结果传给另一个查询。它能完成这个任务，但得有人理解并维护它。

问问仪表板讲什么。如果问题从产品开始，它就属于产品仪表板。先选链接，只有用户确实必须留在同一页时才用绑定。
