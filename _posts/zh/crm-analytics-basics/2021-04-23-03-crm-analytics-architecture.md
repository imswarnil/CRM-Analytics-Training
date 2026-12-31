---
title: "CRM Analytics 架构：数据如何流动"
description: "数据来自 Salesforce 对象、连接器、CSV 文件或 API，经过准备后进入数据集和仪表板。使用实时连接则可以省去复制。"
lang: zh
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /zh/crm-analytics-basics/crm-analytics-architecture/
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
