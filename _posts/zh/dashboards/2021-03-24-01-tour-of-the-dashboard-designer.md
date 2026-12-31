---
title: 仪表板设计器快速导览
nav: 设计器导览
description: 在 CRM Analytics 仪表板设计器中找到组件、查询、属性和画布，了解构建时每个部分的作用。
lang: zh
section: dashboards
number: 1
slug: tour-of-the-dashboard-designer
icon: panels-top-left
permalink: "/zh/dashboards/tour-of-the-dashboard-designer/"
video: pBkGxhKw5p4
start: 42.7
end: 155.8
moments:
- at: 42
  label: 先要知道的词
- at: 65
  label: 打开一个空白仪表板
- at: 80
  label: 左侧的组件
- at: 105
  label: 由格子组成的画布
- at: 117
  label: 右侧的属性和查询
questions:
- q: 仪表板设计器的主要部分有哪些？
  a: 组件工具栏、中间的画布、所选对象的属性，以及给组件供数据的查询列表。
- q: 为什么设计器用网格而不是自由定位？
  a: 组件占据格子，所以页面能按屏幕宽度伸展。您还可以为手机做单独的布局。
links:
- title: Trailhead：快速构建强大的仪表板
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
选择 **Create**，然后 **Dashboard**，从空白仪表板开始。屏幕分四个区域。

- **组件工具栏**，在左侧：图表、表格、筛选器、容器、日期、链接、图片、文本等。把一个拖到画布上即可使用。
- **画布**，在中间：由格子组成的网格。每个组件占若干格，所以页面适应屏幕宽度。
- **属性**，在右侧：当前所选对象的设置。选中图表就看到它的颜色和坐标轴。选中布局就看到背景和列数。
- **查询**：点击画布空白处即可看到。查询带来数据，组件显示数据。

视频把查询叫作 "step"。现在的界面叫 query，但在仪表板 JSON 中您还会遇到旧词。

如果某个设置好像不见了，看看当前选中了什么。大多数时候您看的是别的东西的属性。
