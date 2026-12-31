---
title: 把绑定粘贴到图表查询并测试
description: 把做好的绑定复制到图表分组中，加双引号，清掉查询和组件中的列映射，并测试切换。
lang: zh
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: 粘贴并测试
icon: clipboard-check
permalink: "/zh/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: 复制绑定
- at: 1013
  label: 替换分组并加引号
- at: 1036
  label: 查询中的列映射
- at: 1072
  label: 组件中的列映射
- at: 1119
  label: 为什么两处
- at: 1171
  label: 测试切换
questions:
- q: 粘贴绑定后编辑器报 JSON 无效。忘了什么？
  a: 通常是两侧的双引号。整个绑定在 JSON 中必须是文本值。
- q: 什么时候查询中的列映射（而非组件中的）重要？
  a: 当有人删掉图表、把查询再拖到页面时。新组件复制查询的映射。
snippets:
- title: 之前和之后
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: 分组交互
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
编辑器写出绑定，但您仍要放到正确位置。

1. 复制绑定。
2. 在查询中找 `groups`，删掉整个值，含方括号。绑定本身返回列表。
3. 打一对双引号把绑定贴在中间。编辑器不替您加。
4. 滚到查询中的 `columnMap`，内容换成 `null`。
5. 打开组件部分做同样操作。
6. 保存、打开预览，点两个选项。

目前只有分组改变，度量仍是金额总和。这正是此时想要的：一个改动、一次测试。

图表报错时先看组件中的列映射。很容易清了查询的而忘了另一个。旧映射仍指结果中已没有的字段。
