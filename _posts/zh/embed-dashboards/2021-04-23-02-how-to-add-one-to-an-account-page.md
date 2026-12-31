---
title: 把仪表板嵌入客户页面
description: 在 Lightning App Builder 中编辑客户页面，把 CRM Analytics Dashboard 组件拖上去，然后选择要显示的仪表板。
lang: zh
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: 添加到页面
icon: app-window
permalink: "/zh/embed-dashboards/how-to-add-one-to-an-account-page/"
video: keuwXKOcp1g
start: 138.5
end: 261.4
moments:
- at: 138
  label: 两部分：放置和筛选
- at: 168
  label: 打开一个客户
- at: 200
  label: 编辑页面并添加组件
- at: 227
  label: 选对仪表板
- at: 240
  label: 为这块空间设计仪表板
questions:
- q: 用哪个工具把仪表板放到记录页面上？
  a: Lightning App Builder。打开一条记录，选择 Edit Page，把 CRM Analytics Dashboard 组件拖到页面上。然后保存；如果是新页面，还要激活。
- q: 有些用户能看到嵌入的仪表板，有些看到错误。为什么？
  a: 页面对所有人可见，但仪表板需要 CRM Analytics 许可证和对其应用的访问权限。用可见性规则对其他用户隐藏该组件。
---
把仪表板放到记录页面上不需要代码。

1. 在 Salesforce 中进入 Accounts，打开任意客户。如果列表是空的，把它从 Recently Viewed 改为 All Accounts。
2. 打开右上角的齿轮菜单，选择 **Edit Page**。Lightning App Builder 打开。
3. 在左侧列表中找到分析仪表板组件。2021 年时它还叫 Einstein Analytics。
4. 把它拖到页面上您想放的位置。
5. 它可能会选中您最近打开过的仪表板。如果不是想要的，请在右侧面板中搜索。

为全屏做的大仪表板放在半页里会很难看。请为这个位置单独做一个，只放几个数字和一两个图表。

此时仪表板显示的是所有客户的汇总。下一步是用筛选器把它限定到屏幕上的记录。
