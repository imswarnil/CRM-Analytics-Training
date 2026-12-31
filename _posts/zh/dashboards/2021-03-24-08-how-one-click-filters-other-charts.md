---
title: 分面联动：一次点击如何筛选其他图表
nav: 点击筛选图表
description: 选中一个条形，地图就跳到对应的州。了解分面联动如何连接组件、如何允许多选，以及为什么有些行没有州。
lang: zh
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: "/zh/dashboards/how-one-click-filters-other-charts/"
video: pBkGxhKw5p4
start: 1320.3
end: 1404.7
moments:
- at: 1320
  label: 在预览中试试两个图表
- at: 1332
  label: 一次点击缩放地图
- at: 1344
  label: 一次只能选一个
- at: 1379
  label: 为什么有些交易没有州
questions:
- q: 一个图表能把选择发给别人但自己不响应吗？
  a: 可以。分面联动对发送选择和应用其他组件的筛选有单独的设置，可以关掉一个保留另一个。
- q: 您点击一个商机，地图变空了。仪表板坏了吗？
  a: 大概没有。该客户可能没有账单州，或商机可能没有客户。在改仪表板之前，先在表格中查看那一行。
links:
- title: Trailhead：让仪表板组件可交互
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
打开预览，点击一个商机。地图缩放到其客户所在的州。您并没有设置这个。同一数据集上带查询的组件默认互相筛选，这叫分面联动。

您在每个查询的设置中控制它：

- **分面联动**决定它听哪些其他查询：全部、部分或不听。
- **广播**决定它自己的选择是否发给别人。
- **选择类型**决定用户能选一个值还是多个。视频中的条形图只允许一个。

有些点击得到空地图。那是数据问题。商机没有客户，或客户没有账单州。

在配方中决定如何处理这种缺口，例如把空值替换为 "Unknown"。否则用户会在会议上发现它，从此不再信任这个页面。

分面联动在一个数据集内起作用。不同数据集上的图表需要在它们之间建立连接。
