---
title: CRM Analytics 绑定中的 asString 和 asObject
description: 了解绑定末尾的 asString 和 asObject 做什么，cell、column 和 row 需要什么形状，以及如何检查您要替换的 JSON。
lang: zh
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString 还是 asObject
icon: table-properties
permalink: "/zh/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: 绑定的最后一部分
- at: 1317
  label: 各自返回什么
- at: 1379
  label: row 是列表的列表
- at: 1403
  label: 匹配您替换的形状
- at: 1452
  label: 颜色是一个字符串
questions:
- q: 什么时候用 asObject，什么时候用 asString？
  a: 查询期望列表或对象处（如筛选值或紧凑形式中的度量）用 asObject。期望文本处（如颜色或标签）用 asString。
- q: 绑定末尾需要序列化函数吗？
  a: 需要。选择函数挑数据，最后的函数给出查询或组件属性期望的形式。
---
绑定的最后一部分决定数据的形式。

- `asString()` 把数据变成带双引号的文本。文件中是文本处使用，如颜色。
- `asObject()` 原样传递数据。文件中是列表处使用，如分组或筛选值。

在紧凑形式查询中，这两个最常用。SAQL 查询有自己的一套，例如 `asRange`、`asProjection` 和 `asGrouping`。

形状还取决于选择函数：

- `cell` 给出一个值。
- `column` 给出一个列表。
- `row` 给出包含列表的列表。

替换 JSON 某部分之前，先看现有内容并数方括号。紧凑形式中的度量是列表里套列表。背景颜色只是文本。如果绑定返回的形状不同，组件可能显示错误。
