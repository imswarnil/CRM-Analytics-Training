---
title: 实时 Snowflake 数据和输出连接
nav: 实时数据和输出
description: 从仪表板直接实时查询 Snowflake 表而不复制，并通过输出连接把准备好的数据发送到 S3 或 Snowflake。
lang: zh
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: "/zh/data-sync/how-to-use-live-snowflake-data/"
video: Dll-NX8n5ys
start: 388.6
end: 548.2
moments:
- at: 388
  label: 通过 MuleSoft 连接
- at: 402
  label: 复制表还是实时查询
- at: 441
  label: 创建实时数据集
- at: 465
  label: 把数据发送到 S3 或 Snowflake
- at: 516
  label: 在实时数据集下找到它
questions:
- q: 已同步的 Snowflake 表和实时表有什么区别？
  a: 同步的表按计划复制到 CRM Analytics。实时表留在 Snowflake，每个仪表板查询都在那里运行，所以数据是最新的，但速度取决于 Snowflake。
- q: 如何把数据从 CRM Analytics 发送到另一个系统？
  a: 创建输出连接，例如连到 S3 或 Snowflake，再在配方中用输出节点写入它。
---
并不是所有数据都必须复制。处理外部来源有三种方式。

**输入连接。** 数据同步按计划复制表。然后配方可以把它与 Salesforce 数据连接。

**实时连接。** 表留在 Snowflake。您选中它，选一个应用程序存放，它就会作为实时数据集出现在 Analytics Studio 中。您像探索任何数据集一样探索它，但每次点击都会向 Snowflake 发送一个查询并带回结果。

**输出连接。** 数据方向相反。配方把结果写到 S3 或 Snowflake，其他团队可以在那里使用。

当表非常大或必须保持最新时，选实时。当需要与 Salesforce 记录连接，或很多用户对速度有要求时，选复制。使用实时数据时，每个查看者的每次点击都是数据仓库的工作量，而这是要有人付费的。

Salesforce 目前对实时方式的叫法是 direct data。
