---
title: 列出多条记录的仪表板操作
description: 点击客户名称，选择它的某个商机。显示字段用来区分各条记录。保存、刷新仪表板，并测试两种情况。
lang: zh
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: 从多条记录中选择
icon: list
permalink: "/zh/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: 从客户到它的商机
- at: 312
  label: ID 规则相同，显示字段更多
- at: 341
  label: 保存并刷新
- at: 356
  label: 测试商机菜单
- at: 402
  label: 一条匹配还是多条
questions:
- q: 操作中的显示字段有什么用？
  a: 当一个值匹配多条记录时，用户会看到一个可供选择的列表。显示字段就是列表中的列，所以要选能区分记录的字段，例如名称和负责人。
- q: 您保存了操作，但仪表板上没有菜单。您怎么做？
  a: 重新加载仪表板，因为它仍然使用旧的数据集设置。然后确认组件用的是这个数据集和字段，并且您处于查看模式。
---
操作不一定要打开被点击的那条记录。这里点击客户名称，会跳到该客户的**商机**。

1. 在 **Configure Actions** 中添加字段 Account Name。
2. 对象选 Opportunity，记录 ID 选 Opportunity ID。ID 永远属于您要打开的对象，而不是被点击的字段。
3. 添加三个显示字段：客户名称、商机名称和负责人。
4. 允许打开记录和快速操作，然后保存。
5. 关闭数据集并刷新仪表板，否则看不到变化。

现在测试两种情况。只有一个商机的客户会直接打开它，不出现列表。有两个商机的客户会显示一个带显示字段的小窗口，让用户挑一个。

如果窗口里只显示客户名称，每一行看起来都一样，谁也没法选。

同一个菜单还可以运行快速操作，例如创建个案。
