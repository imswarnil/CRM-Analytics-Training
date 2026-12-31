---
title: 嵌入仪表板的筛选字符串语法
description: 手工编写嵌入的 CRM Analytics 仪表板的筛选字符串：数据集名称、字段、运算符和记录值，支持一个或多个数据集。
lang: zh
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: 筛选字符串语法
icon: braces
permalink: "/zh/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 回顾：放置、筛选、重复
- at: 671
  label: 记录页面还是单独标签页
- at: 708
  label: 手写语法
- at: 727
  label: Lightning 和 Classic 中的引号
- at: 750
  label: 添加第二个数据集
questions:
- q: 嵌入仪表板的筛选字符串需要哪些部分？
  a: 数据集的 API 名称、数据集中的字段、运算符，以及来自记录的值（例如 $Id）。每个数据集在 datasets 对象中有自己的条目。
- q: 字符串中的 filter 和 selection 有什么区别？
  a: 筛选（filter）移除其他所有行，用户只看到那部分数据。选择（selection）在仍包含全部数据的仪表板上高亮该值，用户可以更改。
snippets:
- title: 一个数据集，Lightning 页面
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: 两个数据集，Lightning 页面
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
先回顾一下：把组件放到页面上，选择仪表板，为每个数据集添加一个筛选器。您也可以在应用中给仪表板一个单独的标签页，但那样就没有记录可以筛选了。

大多数时候筛选器构建器就够用。当构建器表达不了您想要的内容时，才需要**筛选字符串**。它有四个部分：

1. 数据集的 API 名称
2. 该数据集中的字段
3. 运算符
4. 来自记录的值，用美元符号书写，例如 `$Id`

如果有更多数据集，在第一个的右方括号后加一个逗号，在同一对花括号内用同样方式写下一个。

出错几乎总是小问题：少了一个括号、用标签代替了 API 名称，或引号不对。视频在 Lightning 中用单引号，在 Classic 中用双引号。先用一个数据集写好并测试，再加下一个。
