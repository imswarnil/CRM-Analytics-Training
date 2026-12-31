---
title: 数据流 filter 节点还是 sfdcDigest 筛选？
description: sfdcDigest 节点上的筛选也可能删掉其他数据集的行。改用 filter 节点，并学会设置默认值和财年偏移。
lang: zh
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: filter 节点还是 digest
icon: funnel
permalink: "/zh/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: 添加 filter 节点
- at: 1410
  label: 在 digest 上筛选的风险
- at: 1473
  label: 有意在源头筛选
- at: 1486
  label: 添加缺失字段
- at: 1499
  label: 设置财年月份偏移
- at: 1521
  label: 维度的默认值
questions:
- q: 在数据到达数据集之前，可以在哪些层级筛选 Salesforce 数据？
  a: 在已连接对象上，这会为所有使用它的地方删除行；或在 filter 节点中，只影响数据流的那个分支。
- q: 公司财年从十月开始。您改什么？
  a: 在数据流的日期字段上把财年月份偏移设为 9。一个数据集中所有日期用同一偏移，否则财年筛选可能给出错误结果。
- q: 按地区分组的条形图缺了一些行。原因可能是什么？
  a: 地区为 null 的行。给维度一个默认值如 N/A，它们就作为单独的组出现。
snippets:
- title: 带 SAQL 的 filter 节点
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: Trailhead：把 Salesforce 数据提取到 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
sfdcDigest 节点有一个筛选条件框。使用时要小心。开启数据同步时，很多数据流可能共用一个同步对象。如果您为自己的数据集把商机限定为今年，另一个需要所有年份的团队可能丢行，还不知道原因。

简单的规则：

- 要筛选**一个数据集**，在 digest 之后添加 filter 节点。
- 要让行不进入**任何数据集**，在同步设置中筛选已连接对象。要有意识地做，并告诉其他人。

digest 节点仍是设置字段的地方：

- **缺失字段：** 在这里选中它，它就传给后续节点。
- **财年：** 打开日期字段，设置财年月份偏移。它是一月之后的月数，所以十月是 9。
- **默认值：** 给每个维度一个默认值如 "N/A"。空值可能从分组中掉出去。
- **多选选项列表：** 标记为多值并设置分隔符。
