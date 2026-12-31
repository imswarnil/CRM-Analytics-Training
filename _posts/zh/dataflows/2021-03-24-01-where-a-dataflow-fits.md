---
title: 数据流处在什么位置
description: 数据集可以来自报表、数据同步、CSV 文件或 API。看看数据流处在它们之间的哪里，以及为什么计划的顺序很重要。
lang: zh
section: dataflows
number: 1
slug: where-a-dataflow-fits
nav: 数据流的位置
icon: map
permalink: "/zh/dataflows/where-a-dataflow-fits/"
video: fiVVRLc58Yw
start: 23.0
end: 204.8
moments:
- at: 23
  label: 所有数据来源的全景
- at: 84
  label: 数据同步与已连接对象
- at: 125
  label: CSV 文件与 API 上传
- at: 149
  label: 加载后用配方还是数据流
- at: 191
  label: 要保持顺序的三个计划
questions:
- q: 数据同步、数据流和配方都在每晚运行。应按什么顺序运行？
  a: 先数据同步，然后是读取同步对象的数据流或配方，最后是读取它们生成数据集的作业。顺序错了，作业不报错就结束，却用了昨天的数据。
- q: 每个数据集都来自数据流或配方吗？
  a: 不是。CSV 上传、趋势化的 Salesforce 报表和 External Data API 都可以直接创建数据集。
links:
- title: Trailhead：把 Salesforce 数据提取到 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
数据到达数据集常见有四条路：

- 按计划趋势化的 Salesforce 报表。它直接写入数据集。
- Salesforce 对象，或带连接器的外部系统。数据同步先复制它们，然后数据流或配方读取副本。
- 您手动上传的 CSV 文件。
- 通过 API 发送数据的 ETL 工具或您自己的代码。

数据进来之后，配方或数据流可以组合它。数据流还能在构建数据集时添加字段。

人们常忘的是时间安排。同步、数据流和配方各有自己的计划。如果数据流在同步完成前启动，不会有任何失败，但用户看到的是旧数字。在它们之间留足时间，或让某个作业在前一个完成时启动。

新工作请先看配方。许多组织仍在运行数据流，所以您需要能读懂并修复它们。
