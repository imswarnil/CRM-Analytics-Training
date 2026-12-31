---
title: 设置数据同步：字段、筛选器和计划
nav: 字段、筛选、计划
description: 在 Data Manager 中打开 Connect，查看已同步对象，在源头筛选大对象，并为每个连接设置自己的计划。
lang: zh
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: "/zh/data-sync/how-to-set-filters-and-a-schedule/"
video: Dll-NX8n5ys
start: 196.1
end: 388.8
moments:
- at: 196
  label: 在 Data Manager 中找到 Connect
- at: 246
  label: 同步哪些字段
- at: 273
  label: 在源头筛选行
- at: 320
  label: 立即运行或更改模式
- at: 339
  label: 为每个连接安排计划
questions:
- q: 一个对象有 5000 万行，而仪表板只需要两年的数据。在哪里筛选？
  a: 在该对象的同步设置中，这样只复制这些行。基于副本构建的每个数据集都会带上这个筛选，所以要确认没人需要更早的数据。
- q: 一个新的 Salesforce 字段没有出现在配方里。您检查什么？
  a: 检查已同步对象中是否选中了该字段，以及之后是否运行过同步。然后检查 Integration User 是否有读取权限。
---
关于同步的一切都在 Data Manager 的 **Connect** 下。第一个连接是您自己的 Salesforce 组织。其他来源（例如 Redshift 或另一个组织）的连接器也在这里添加。

**字段。** 点击一个对象，查看复制了哪些字段。CRM Analytics 只复制有人要求过的字段，而不是整个对象。

**筛选器。** 可以给对象添加筛选器。如果有 5000 万个商机，而只需要今年和去年的，筛选后可能降到 1000 万。之后的每个作业都更快。

**模式。** 每个对象都可以选完全或增量。

**计划。** 每个连接有自己的计划，所以 Salesforce 数据可以每小时同步一次，数据仓库每晚一次。

使用筛选器要小心。它作用于所有用到这个对象的数据集。如果同事以后需要五年的历史，他的数据集只会显示两年，而且没有任何警告。请记下您设了哪些筛选器以及原因。
