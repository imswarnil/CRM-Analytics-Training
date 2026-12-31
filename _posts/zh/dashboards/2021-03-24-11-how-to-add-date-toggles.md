---
title: 为本季度和去年添加切换按钮
nav: 季度和年份切换
description: 让查看者在本季度和去年同季度间切换。构建切换查询、克隆它们，并阻止按钮消失。
lang: zh
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/zh/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: 日期期间的切换按钮
- at: 132
  label: 先创建查询
- at: 186
  label: 隐藏没人需要的值
- at: 213
  label: 放到切换组件上
- at: 237
  label: 为年份克隆查询
- at: 320
  label: 阻止按钮消失
- at: 345
  label: 去掉格子间距
questions:
- q: 当您选择某项时切换组件少了一些按钮。怎么修？
  a: 切换背后的查询正被其他组件筛选。关闭该查询的“应用分面联动筛选”，所有按钮就保留了。
- q: 像“去年同季度”这样的值应该在哪里计算？
  a: 在配方中作为数据集字段。这样切换组件可直接使用，所有仪表板共用同一定义。
snippets:
- title: 季度切换背后的行
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: Trailhead：添加筛选仪表板的选择器
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
配方已经把每一行标为本季度、去年同季度或其他。现在给用户做按钮。

1. 创建名为 "Quarter selection" 的查询，按该字段分组。
2. 筛选同一字段，去掉“其他季度”。没人需要它的按钮。
3. 把切换组件拖到画布上，把查询拖到它上面。
4. 为年份切换克隆查询。改名称、分组和筛选器。筛选器仍指向季度字段，所以删掉它再加新的。

在预览中试试。您会看到一个问题：选一个季度后一些年份按钮消失。两个切换组件在互相筛选。

要阻止这种情况，打开每个切换的查询，关闭应用分面联动筛选。切换仍然筛选图表，但没有东西筛选切换本身。

外观小技巧：如果用户不喜欢组件间的空隙，把布局的格子间距设为零。
