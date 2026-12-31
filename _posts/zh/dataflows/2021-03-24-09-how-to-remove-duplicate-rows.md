---
title: 在数据流中删除重复行
description: 每条记录只保留最新一行。按日期降序排序，用 computeRelative 标记最新行，再用 filter 节点丢掉其余。
lang: zh
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: 删除重复行
icon: copy-x
permalink: "/zh/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 目标：每个商机一行
- at: 58
  label: 添加第二个 computeRelative 节点
- at: 86
  label: 降序排序，最新的在前
- at: 177
  label: 看标记如何工作
- at: 254
  label: 按标记筛选
- at: 344
  label: 检查两个数据集
questions:
- q: 在数据流中如何只保留每个客户的最新记录？
  a: 在 computeRelative 节点中按客户分区、按日期降序排序。标记没有前一行的那行，再用 filter 节点只保留标记行。
- q: 如何编写保留 Status 为 Open 的行的 filter 节点？
  a: Status:EQ:Open，不带引号。比较区分大小写。也可以打开 Use SAQL，写 SAQL 条件。
snippets:
- title: filter 节点：保留最新行
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
每个商机有多行，您只要最新的。没有“最后”函数，所以反向排序。

1. 从同一个已加载的数据集添加 computeRelative 节点。
2. 按商机分区，按快照日期**降序**排序。现在最新行在组内第一位。
3. 添加名为 DupFlag 的字段。它取前一行的商机名称，默认值 "N/A"。
4. 最新行之前没有东西，所以得到 "N/A"。每个较旧的行得到一个名称。
5. 添加 filter 节点，条件为 `DupFlag:EQ:N/A`。
6. 把结果注册为新数据集。

一个已加载的数据集可以供给两个分支。不必再加载一次。

筛选有自己的简短语法，不带引号。大小写有区别。结果为空时先查这个。

运行后把两个数据集都以表格打开。第一个有所有月份。第二个应是每个商机一行。
