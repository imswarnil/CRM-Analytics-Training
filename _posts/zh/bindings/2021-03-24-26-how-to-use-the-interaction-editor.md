---
title: 在高级编辑器中创建绑定
description: 让高级编辑器写绑定：选源查询、数据和格式，复制到图表前检查结果。
lang: zh
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: 绑定编辑器
icon: sliders-horizontal
permalink: "/zh/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: 打开高级编辑器
- at: 738
  label: 要替换什么
- at: 766
  label: 选源查询
- at: 822
  label: 挑数据
- at: 865
  label: column 适合分组
- at: 959
  label: 选择和 asObject
questions:
- q: 高级编辑器比仪表板 JSON 多了什么？
  a: 它只显示选中的组件及其查询。还根据您的选择构建绑定并显示返回值，保存前就能看到错误。
- q: 为什么先看结果再切到选择有用？
  a: 结果显示源能给的所有值，您可以检查列和形状。然后改为选择得到真正的绑定。
snippets:
- title: 编辑器为分组写的绑定
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: 数据序列化函数
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
您不用再搜整个仪表板文件。选图表打开 **Advanced Editor**。它显示两小部分（组件和查询），并能替您构建绑定。

1. 选 **Create Interaction**。
2. 挑源查询。预览显示其行，可确认选对。
3. 选数据种类：cell、column 或 row。分组取 column，因为该属性是列表。
4. 选字段，这里是 `group_by`。
5. 源设为选择，因为用户会点击。
6. 格式设为对象。

每一步都能看到绑定和返回值。先用结果看查询提供什么，最后改成选择。

预览是帮忙的，不替您决定。视频中它不显示字符串的双引号，所以把语法与您要替换的属性比较。
