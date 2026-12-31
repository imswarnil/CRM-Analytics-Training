---
title: 为数据集启用操作
description: 操作让用户从仪表板打开或更新 Salesforce 记录。只需在数据集上设置一次，基于它的所有透镜和仪表板都能使用。
lang: zh
section: dashboard-actions
number: 1
slug: how-to-turn-on-actions
nav: 启用操作
icon: mouse-pointer-click
permalink: "/zh/dashboard-actions/how-to-turn-on-actions/"
video: vr5qqwdUbac
start: 4.6
end: 169.6
moments:
- at: 4
  label: 操作给用户带来什么
- at: 44
  label: 哪些字段需要菜单
- at: 87
  label: 找到仪表板背后的数据集
- at: 114
  label: 数据集页面显示什么
- at: 138
  label: 打开 Configure Actions
questions:
- q: 操作在哪里配置，仪表板上还是数据集上？
  a: 在数据集上，针对选定的字段。之后，凡是显示该数据集这个字段的透镜和仪表板都会有这个菜单。
- q: 设置操作之前，您需要知道什么？
  a: 用户会点击哪个字段、应该打开哪个 Salesforce 对象，以及数据集中哪个字段保存该记录的 ID。
---
仪表板显示出一个问题，用户想解决它。没有操作时，他们要复制客户名称，到 Salesforce 里搜索。有了操作，名称旁边的小菜单就能打开记录。

这个功能在**数据集**上设置，不在仪表板上。设置一次，凡是显示该数据集这个字段的透镜和仪表板都会出现菜单。

先决定哪些字段需要它。问问用户，或看看他们用得最多的表格。常见的是客户名称和商机名称。

1. 查看仪表板使用哪个数据集。
2. 在 Analytics Studio 中找到它，打开它的菜单，选择 **Edit**。
3. 页面显示 API 名称、数据来自哪里、在哪里使用，以及它的安全设置。
4. 按 **Configure Actions**。

如果仪表板使用两个数据集，每个都需要单独设置。每次创建数据集时，把这一步放在最后做，也就是在设置好字段标签和格式之后。
