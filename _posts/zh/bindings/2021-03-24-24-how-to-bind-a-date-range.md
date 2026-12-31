---
title: asDateRange：在 SAQL 中绑定日期范围
description: 给用户切换中自己的日期选项，用 asDateRange 把起止传给 SAQL 查询，用于日期组件没有提供的范围。
lang: zh
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: 日期范围
icon: calendar-clock
permalink: "/zh/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: 在筛选器中混合日期部分
- at: 1049
  label: 在文本组件中显示日期
- at: 1079
  label: 带日期范围的自定义查询
- at: 1107
  label: 更多可学的例子
questions:
- q: asDateRange 需要什么输入？
  a: 列表中的开始和结束。可以是当前年、当前日等相对日期，或固定日期。一个为 null 时该侧范围开放。
- q: 输入为 null 时 asDateRange 怎样？
  a: 写一个接受所有日期的条件，所以查询不过滤。
snippets:
- title: 带开始和结束的选项
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: SAQL 查询中的筛选器
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: 日期范围筛选器
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
日期组件覆盖多数需求。有时用户想要几个您自定范围的按钮，如 "This year so far" 和 "Next 30 days"。

用自定义查询和 SAQL 查询构建：

1. 在自定义查询中给每个选项一个标签和一对值：开始和结束。
2. 作为切换显示。
3. 在 SAQL 查询中用 `asDateRange` 绑定筛选器。它的参数是日期，用年、月、日字段写。

范围包含首日和末日。一侧留空（`null`）表示“直到今天的一切”。

先看这件事是否应放在数据里。如果几个仪表板需要相同分桶，在配方中建字段。之后普通筛选器就行，也没有绑定要维护。

要在文本组件中显示日期分组，用带完整字段名（含波浪号）的 `cell` 和 `asString`。
