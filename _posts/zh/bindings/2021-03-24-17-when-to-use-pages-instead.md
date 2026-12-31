---
title: 用两个仪表板页面代替绑定
description: 不碰 JSON 得到动态分组效果：两个页面、一段看似选中的文本和指向另一页的链接。连图表类型都能变。
lang: zh
section: bindings
number: 17
slug: when-to-use-pages-instead
nav: 改用页面
icon: files
permalink: "/zh/bindings/when-to-use-pages-instead/"
video: gGfPFYeHgh8
start: 845.9
end: 1085.3
moments:
- at: 845
  label: 为什么页面可能更简单
- at: 880
  label: 构建第一页
- at: 940
  label: 添加第一个图表
- at: 975
  label: 构建第二页
- at: 1033
  label: 链接页面并测试
- at: 1058
  label: 页面还是绑定？
questions:
- q: 说一件页面能做而分组绑定不替您做的事。
  a: 每页可有自己的图表类型和布局。用绑定是改一个图表的字段。
- q: 什么时候绑定仍比页面好？
  a: 当分组和度量组合很多时。否则每个组合都要建并维护一页。
---
两个页面能像一个切换，没人需要编辑 JSON。

1. 在第一页添加灰底文本 "Type"，让它看似选中。
2. 旁边添加文本为 "Industry" 的链接组件。
3. 添加按客户类型分组的图表。
4. 反过来建第二页："Industry" 是文本，"Type" 是链接，图表按行业分组。
5. 把每个链接组件链到另一页。

点击时页面切换，感觉像开关。因为每页有自己的图表，一个可以是环形图、另一个是条形图。

代价是双倍工作。改颜色或标题时两页都要改。

两三个视图用页面。分组和度量组合很多时绑定更好维护，即使构建更久。
