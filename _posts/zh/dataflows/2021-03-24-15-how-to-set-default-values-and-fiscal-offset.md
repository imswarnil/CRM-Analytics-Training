---
title: 数据流中的默认值和财年月份偏移
description: 在 sfdcDigest 节点上选中缺失字段，为日期设置财年月份偏移，并用 N/A 这样的默认值替换空的维度值。
lang: zh
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: 默认值和财年偏移
icon: calendar-cog
permalink: "/zh/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: 添加缺失字段
- at: 1499
  label: 设置财年月份偏移
- at: 1521
  label: 维度的默认值
- at: 1542
  label: 多值字段
questions:
- q: 公司财年从十月开始。您改什么？
  a: 在数据流的日期字段上把财年月份偏移设为 9。一个数据集中所有日期用同一偏移，否则财年筛选可能给出错误结果。
- q: 按地区分组的条形图缺了一些行。原因可能是什么？
  a: 地区为 null 的行。给维度一个默认值如 N/A，它们就作为单独的组出现。
links:
- title: Trailhead：把 Salesforce 数据提取到 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
您在 sfdcDigest 节点上设置要从 Salesforce 读取的字段。点击该节点即可修改。

- **缺失字段：** 打开字段列表，选中该字段，它就传给后续节点。
- **财年：** 打开日期字段，设置财年月份偏移。它是一月之后的月数，所以十月是 9。
- **默认值：** 给每个维度一个默认值如 "N/A"。空值可能破坏您的分组，而条形图可能不会让您看出它们的存在。
- **多值字段：** 标记为多值并设置分隔符。

digest 节点上的改动会流向它下面的每个节点。更新数据流并运行，然后在数据集中检查新值。
