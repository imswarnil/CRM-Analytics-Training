---
title: 绑定语法：如何阅读
description: 从里向外读 CRM Analytics 绑定：源查询、选择或结果、行、列、默认值和输出格式。
lang: zh
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: 读一个绑定
icon: scan-eye
permalink: "/zh/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: 追踪值及其格式
- at: 1039
  label: 两对花括号标记绑定
- at: 1059
  label: cell、column 或 row
- at: 1128
  label: 选择或结果
- at: 1194
  label: 空选择时的默认值
- at: 1218
  label: 或者让选择成为必填
questions:
- q: 选择绑定和结果绑定有何区别？
  a: 选择绑定用用户在查询中点击的内容。结果绑定用查询返回的行，所以不需要点击。
- q: cell(Stage_1.selection, 0, "StageName") 中的 0 是什么意思？
  a: 是行索引，计数从零开始。它取第一个选中行。
- q: 如何防止没选任何东西时绑定失败？
  a: 用 coalesce 给默认值，或把源查询设为单选（必填），让值总是存在。
snippets:
- title: 一个带默认值的值
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: 同一位置，选择或结果
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: 交互语法
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
绑定位于两对花括号之间。从里向外读就不难了。

1. **哪个查询？** 第一个名称是源查询的 ID，不是标签。
2. **选择还是结果？** `.selection` 等待点击。`.result` 取查询返回值，即使该查询不在任何组件上。
3. **多少？** `cell` 给一个值，`column` 给一个字段的值，`row` 给整行。
4. **哪一个？** 数字是行号，从零计。然后是字段名。
5. **如果为空呢？** `coalesce` 给一个替代值。
6. **什么形式？** 最后部分如 `asString()`，按落点塑造输出。

多数错误在第 1 和第 6 点：把标签当 ID，或形式错误。

不想写额外代码避免空值时，把源查询设为必填单选。
