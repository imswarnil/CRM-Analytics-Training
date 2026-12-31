---
title: 添加数字组件和极坐标仪表盘 KPI
nav: 数字和极坐标仪表
description: 用极坐标仪表盘和数字组件补齐 KPI 行。缩写长数字，并在总计低于限值时把文字标红。
lang: zh
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/zh/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: 添加极坐标仪表盘
- at: 1157
  label: 添加数字组件
- at: 1181
  label: 外部金额总和
- at: 1193
  label: 标题和缩写数字
- at: 1206
  label: 用规则给数字上色
questions:
- q: 数字组件显示 1.2M，但财务需要精确数字。您能做什么？
  a: 关闭缩写格式，或告诉他们在查看模式下把鼠标移到数字上，会显示精确值。
- q: 仪表板顶部放几个 KPI？
  a: 只放能引出决策的，通常三到五个。再多人们就一个都不看了。
links:
- title: Trailhead：快速构建强大的仪表板
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
趋势旁边再放两个指标。

**极坐标仪表盘**

1. 拖一个图表，缩小并打开其查询。
2. 保留行计数、不分组。
3. 从建议图表中选极坐标仪表盘。

**数字**

1. 拖一个数字组件，点击中间构建查询。
2. 用外部开票金额的总和，这个度量来自 CSV 文件而不是 Salesforce。不要分组。
3. 写简短标题，打开缩写数字格式，让长数字变成类似 1.2M。
4. 在条件格式中加一条规则：值低于十亿时文字变红。

规则可以给背景或文字上色。文字更柔和，在深色页面上通常足够。

输入限值时数清零的个数。十亿有九个零，限值小十倍会让一切看起来都没问题。
