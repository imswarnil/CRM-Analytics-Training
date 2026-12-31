---
title: "CRM Analytics 架构：数据如何流动"
description: "数据来自 Salesforce 对象、连接器、CSV 文件或 API，经过准备后进入数据集和仪表板。使用实时连接则可以省去复制。"
lang: zh
section: crm-analytics-basics
number: 3
slug: architecture
nav: "架构"
icon: network
permalink: /zh/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "导入数据的几种方式"
  - at: 581
    label: "实时连接和输出连接"
  - at: 628
    label: "为什么不会拖慢您的组织"
questions:
  - q: "数据如何进入 CRM Analytics？"
    a: "通过本地 Salesforce 连接、连接其他云的连接器、上传 CSV，或者 External Data API（ETL 工具也可以使用它）。"
  - q: "什么是实时数据集？"
    a: "实时数据集直接查询 Snowflake 等外部数据源，不复制数据行。适合数据量太大无法复制，或者必须保持最新的情况。"
---
CRM Analytics 与您的 Salesforce 组织并列，运行在同一个云中。数据可以通过几种方式进入：

- 内置的本地连接读取标准和自定义 Salesforce 对象。
- 连接器读取其他 Salesforce 云和其他云系统。
- 您可以上传 CSV 文件。
- ETL 工具或您自己的 API 代码可以把数据推送进来。

数据先到达准备层。您在这里连接不同来源、添加计算字段并保存数据集。仪表板、故事和预测都建立在这些数据集之上。

复制并不是唯一的选择。实时连接直接在 Snowflake 等数据源中查询，不保存数据行。输出连接的方向相反，把准备好的数据发送出去，例如发送到 Amazon S3 或 Snowflake。

很多人担心繁重的查询会拖慢 Salesforce。其实不会，因为分析在独立的硬件上运行，与存放记录的数据库是分开的。
