---
title: 设置图表格式：主题、标题和参考线
nav: 主题与目标线
description: 让条形图易读：主题与背景匹配，去掉不需要的标题和图例，并加一条表示目标的红线。
lang: zh
section: dashboards
number: 6
slug: how-to-format-a-chart
icon: paintbrush
permalink: "/zh/dashboards/how-to-format-a-chart/"
video: pBkGxhKw5p4
start: 1006.3
end: 1150.2
moments:
- at: 1006
  label: 给图表加标题
- at: 1025
  label: 去掉坐标轴标题和图例
- at: 1053
  label: 主题和背景要配套
- at: 1097
  label: 添加参考线
- at: 1129
  label: 重命名坐标轴上的度量
questions:
- q: 如何在条形图上显示销售目标？
  a: 在度量轴上添加参考线，带数值、标签和颜色。绑定可以让数值随选择变化。
- q: 您设了深色背景，标签不见了。发生了什么？
  a: 图表仍用浅色主题，所以文字是深色的。改用深色主题，或浅色背景。
links:
- title: Trailhead：让仪表板组件可交互
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
新图表显示的内容比人们需要的多。在组件属性中清理一下。

- **标题。** 写明图表显示什么，例如 "Amount by opportunity"。
- **Y 轴标题。** 当图表标题已经说明时隐藏它。
- **图例。** 只有一个度量时隐藏。
- **度量标签。** 把坐标轴上的 "Sum of Amount" 改为用户常说的词，例如 "Opportunity amount"。

**主题和背景**是两个配套的设置。背景是组件后面的颜色。主题决定文字和条形的颜色。如果背景调深而主题保持浅色，标签几乎看不清。两个都要改。

**参考线**让一串条形变成答案。在 x 轴设置中加一条 500 万处的线，命名为 "Goal"，设为红色。大家一眼看出哪些交易超过了它。

记住这条线是固定数字。目标改变时，得有人更新它。
