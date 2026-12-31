---
title: 在两个数据集间连接日期部分
description: 日期筛选器在两个数据集上都生效，但点击月份条不生效。连接图表实际发送的年月字段。
lang: zh
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: 连接日期部分
icon: calendar-range
permalink: "/zh/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: 在数据中准备日期部分
- at: 784
  label: 已连接日期和日期筛选器
- at: 828
  label: 点击月份无反应
- at: 856
  label: 日期分组的真实名称
- at: 894
  label: 在 JSON 中编辑连接
- at: 984
  label: 测试点击
questions:
- q: 两个数据集按 Close Date 连接，但点月份条不过滤另一图表。为什么？
  a: 图表发送的是合并的年月字段，不是日期。该合并字段需要自己的连接。
- q: 像 "This week" 或 "Late" 这种日期分桶应在哪里计算？
  a: 在配方或数据流中。它成为人人可按之过滤的普通字段，不需要绑定。
snippets:
- title: 按年月的连接
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
两个数据集按关闭日期连接。顶部日期筛选器按预期改变两个图表。但点一个月份条只改变自己的数据集。

原因是图表发送的内容。按年和月分组的图表不发送日期。它发送中间带三个波浪号的合并字段 `CloseDate_Year~~~CloseDate_Month`。您的连接不包含它。

1. 看图表查询，复制日期分组名称。
2. 打开 JSON，找 `dataSourceLinks`。
3. 复制日期的连接并粘贴成新的。
4. 在副本中为每个数据集使用年月名称。

原连接也保留。日期筛选器仍需要它。视频为省时间直接改原连接。

如果图表按季度分组，为季度名称做连接。您自己的日期分组就在配方里加字段再连接。
