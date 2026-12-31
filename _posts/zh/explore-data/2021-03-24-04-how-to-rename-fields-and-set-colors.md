---
title: 在透镜中重命名数据集字段并设置颜色
nav: 标签、颜色、列
description: 用 Fields 面板重命名字段、选择默认表格列并给值固定颜色，让每个新图表一开始就有正确设置。
lang: zh
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: "/zh/explore-data/how-to-rename-fields-and-set-colors/"
video: G3NLtd5A1VM
start: 462.8
end: 736.4
moments:
- at: 462
  label: Fields 面板改什么
- at: 505
  label: 要做的改动
- at: 545
  label: 设置默认列
- at: 587
  label: 重命名维度
- at: 640
  label: 给某个值单独配色
- at: 682
  label: 不要在这里改值名
questions:
- q: 怎样让字段标签一次对所有新图表生效？
  a: 在透镜中打开数据集，选择 Fields，编辑标签并保存。它随数据集存储，所以新图表和其他构建者也能用到。
- q: 用户希望值 Customer 显示为 Client。在哪里改？
  a: 在配方中，作为新字段或修改后的字段。在 Fields 面板中改标签只改变显示，筛选和 SAQL 仍用 Customer，大家会糊涂。
---
新数据集的标签类似 `AccountId.Name`。透镜中的 **Fields** 面板让您为所有人修好它，因为这些设置属于数据集，而不是您的图表。

有三项改动值得马上做：

1. **默认列。** 选人们在值表格中想要的四五个字段，例如客户、商机、负责人和金额。
2. **标签。** 把 `AccountId.Name` 改为 "Account Name"，把 `OwnerId.Name` 改为 "Rep Name"。
3. **颜色。** 打开一个维度，编辑它的值，给每个重要的值一个固定颜色。这样 "Customer" 在每个图表中都是同一种绿色。

做这些需要编辑数据集的权限。

同一界面还能重命名值，例如 Customer 改为 Client。请避免。数据仍保留旧词，筛选或查询仍写 Customer，图表却显示 Client。值请在配方里改。

这些在做第一个仪表板之前一次做好。以后就得一个图表一个图表地清理。
