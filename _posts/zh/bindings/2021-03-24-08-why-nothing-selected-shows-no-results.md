---
title: 为什么什么都没选时绑定不显示结果
description: 用 asString 时空选择变成单词 null，图表为空。用 asObject 时筛选器被跳过。用 Show Details 自己检查。
lang: zh
section: bindings
number: 8
slug: why-nothing-selected-shows-no-results
nav: 未选任何项
icon: circle-dot
permalink: "/zh/bindings/why-nothing-selected-shows-no-results/"
video: cTMxqvR6Txc
start: 315.0
end: 614.8
moments:
- at: 315
  label: 在仪表板上找绑定
- at: 362
  label: 组件上的 Show Details
- at: 443
  label: 无选择时 asString 的 cell
- at: 501
  label: 无选择时 asObject 的 cell
- at: 552
  label: 选了两行，只用一个值
questions:
- q: 不打开 JSON 如何调试绑定？
  a: 打开组件菜单选 Show Details。您看到带绑定的原始查询和填入值后的查询。
- q: 选了两个条但图表只显示一个。为什么？
  a: 绑定用了只返回单值的 cell。用 column 传每个选中值。
- q: 索引 0 给您哪个选中行？
  a: 查询排序中的第一个，不是用户先点的那个。
snippets:
- title: 什么都没选时被跳过的筛选器
  lang: json
  code: |
    "filters": [
      [
        "OpportunityId",
        "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
        "in"
      ]
    ]
---
两个绑定看起来几乎相同，但首次点击前行为不同。

用 `cell(...).asString()` 且无选择时，查询搜索 ID 为单词 "null" 的记录。没有这样的记录，所以组件说没找到结果。

用 `cell(...).asObject()` 时筛选器收到真正的空值。筛选器不应用，所有行保持可见。多数仪表板想要的就是这个。

不必猜。打开组件菜单，选 **Show Details** 再选较长视图。它显示查询的两个版本：

- 原始的，里面是您的绑定
- 最终的，值已填入

每次点击后比较。

选了两行时，索引 0 只返回一个。它按查询的排序，所以点击顺序无关。

每个绑定测三次：无选择、选一个、选两个。
