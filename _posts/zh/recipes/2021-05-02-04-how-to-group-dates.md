---
title: 把日期归为 Last Year 和 Last 30 Days
nav: 日期分桶
description: 在配方中用相对日期分桶把行标为 Last Year 或 Last 30 Days，仪表板只需一个简单切换。避免范围重叠。
lang: zh
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/zh/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: 日期范围的切换按钮
- at: 686
  label: 绝对范围还是相对范围
- at: 699
  label: 标记去年
- at: 749
  label: 范围不能重叠
- at: 799
  label: 60 到 30 天前、最近 30 天
- at: 876
  label: 其他日期和空值
questions:
- q: 绝对日期分桶和相对日期分桶有什么区别？
  a: 绝对分桶有固定起止日期。相对分桶从配方运行当天起算，所以会自己向前移动。
- q: 用相对日期分桶建的字段上周对、今天错。为什么？
  a: 标签在配方运行时写入。如果配方停止运行，"Last 30 days" 仍表示最后一次运行前的 30 天。
links:
- title: Salesforce Blogger：解密配方中的日期
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
用户喜欢日期范围切换按钮。在配方中给每行打标签，切换只需列出一个字段的值。

选中结束日期，点击 **Bucket**，选 **Relative**。为每个范围设起止：

| 标签 | 单位 | 从 | 到 |
| --- | --- | --- | --- |
| Last year | 年 | -1 | -1 |
| 60 to 30 days ago | 天 | -60 | -30 |
| Last 30 days | 天 | -29 | 今天 |

一个字段里可以混用年、季度和天。范围不能重叠，因为一行只能有一个标签。"Current year" 和 "Current quarter" 放不进同一字段。为它们建两个字段。一月初，"Last 30 days" 也会延伸到去年，所以也要测试。

给剩余日期和空值也打标签。每天安排运行配方，否则标签会变旧。
