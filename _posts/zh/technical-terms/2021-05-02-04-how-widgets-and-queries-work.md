---
title: 仪表板上的组件和查询如何工作
nav: 组件和查询
description: 组件是您看到的东西，step 是它背后的查询。跟着一个图表从屏幕走到数据集，经过它的 XMD，再回来。
lang: zh
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: "/zh/technical-terms/how-widgets-and-queries-work/"
video: gIba679YfL0
start: 323.5
end: 437.7
moments:
- at: 323
  label: 图表背后是什么
- at: 341
  label: 组件与 step
- at: 374
  label: 到数据集的往返路径
- at: 402
  label: 隐藏的仪表板 XMD
questions:
- q: 组件和 step 有什么区别？
  a: step 是获取数据的查询。组件是显示结果的图表、表格或筛选器，多个组件可以使用同一个 step。
- q: 您把仪表板 JSON 复制到另一个仪表板，条件格式没了。为什么？
  a: 条件格式保存在仪表板的 XMD 中，这是一个单独的文件，不在仪表板 JSON 里。也要通过 REST API 复制那个文件。
---
仪表板上的每个图表都是两样东西。**组件**是画面。**step** 是给它供数据的查询。如今界面上原来写“step”的地方改叫“query”了，但 JSON 里仍用 "steps"，所以两个词您都会遇到。

仪表板打开时发生的事是这样的：

1. step 把查询发给数据集。
2. 数据集返回用户有权看到的行。
3. 数据集的 XMD 添加标签、数字格式和颜色。
4. 组件画出结果。

一个仪表板可以使用多个数据集，每个数据集带着自己的 XMD。所以您在数据集上改的标签，会在所有使用它的仪表板上改变。

有一个细节常让人意外。条件格式（例如低于目标显示红色）不在仪表板 JSON 里。它在第二个文件里，即仪表板 XMD，只能通过 API 访问，屏幕上看不到。手动复制或迁移仪表板时记得它。
