---
title: 用 SOQL step 显示实时 Salesforce 数据
nav: 用 SOQL 取实时数据
description: SOQL step 直接读取 Salesforce，仪表板能在下一次数据作业运行前显示今天的个案。只用于一两个数字。
lang: zh
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/zh/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: 为什么数据集的数字可能是旧的
- at: 456
  label: 直接查询 Salesforce
- at: 480
  label: 注意性能
questions:
- q: 仪表板必须显示最近一小时创建的个案。数据集每晚刷新。您有什么建议？
  a: 为这一个数字添加 SOQL step，让它直接读取 Salesforce。其余仍用数据集，因为 SOQL step 多了会拖慢仪表板。
- q: SOQL step 在分面联动中表现如何？
  a: 它不支持分面联动。如果其他地方的点击要筛选结果，必须用绑定传递选择。
snippets:
- title: 统计今天打开的个案
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: Salesforce Developers：soql step 类型
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
数据集是一份副本。如果上一个作业在午夜运行，今天早上打开的个案就不在里面。对大多数图表这没问题。但像“该客户今天打开的个案数”这种数字就不行。

**SOQL step** 解决这个问题。它跳过数据集，每次仪表板加载时直接问 Salesforce。查询用 SOQL 编写，和 Salesforce 开发者用的是同一种语言，放在仪表板 JSON 中。

使用前要知道三点：

- 查询中的每个字段还必须列为字符串、数字或分组。
- 查看者需要对对象及其字段的访问权限，并且只能得到 Salesforce 允许他看的记录。
- 它不与其他图表分面联动。

它还给在线系统增加负担，并且比数据集查询慢。每个仪表板一两个没问题。如果大部分图表都需要实时数据，Salesforce 报表可能是更好的工具。
