---
title: 在仪表板上添加美国各州地图
nav: 美国各州地图
description: 一次完成查询和图表，从条形图切换到地图，把 World Countries 改为 US States，并为点击打开自动缩放。
lang: zh
section: dashboards
number: 7
slug: how-to-add-a-us-state-map
icon: map-pinned
permalink: "/zh/dashboards/how-to-add-a-us-state-map/"
video: pBkGxhKw5p4
start: 1150.0
end: 1318.2
moments:
- at: 1150
  label: 添加图表的常用方式
- at: 1184
  label: 一次点击完成两步
- at: 1196
  label: 按账单州的金额总和
- at: 1224
  label: 找到地图图表
- at: 1250
  label: 把地图改为美国各州
- at: 1291
  label: 主题、背景和图例
questions:
- q: 您为美国各州选了地图图表，但它一直是空的。检查什么？
  a: 地图类型。它默认是世界各国，请改为美国各州。然后检查州字段中的值。
- q: 向仪表板添加新图表的快捷方式是什么？
  a: 把图表组件拖到画布上，点击中间的按钮。在那里构建查询，按 Done 时它就已连接到组件。
---
大多数时候您不会先创建查询。把图表组件拖到画布上，点击中间的按钮。查询编辑器打开。

做按州的金额地图：

1. 把查询命名为 "Amount by state"。
2. 用金额总和，按账单州分组。
3. 打开图表列表。建议里可能已经有地图，因为值看起来像州名。如果没有，滚到地图部分。
4. 打开格式选项，找到地图设置。把类型从世界各国改为 **US states**。
5. 打开 **Auto Zoom**，按 Done。

然后像其他组件一样设置样式：标题、深色主题配深色背景、不要图例。

第 4 步是大家常忘的。默认是世界地图，各州在上面找不到位置，查询虽然对，地图看起来却是坏的。
