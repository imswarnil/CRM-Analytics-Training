---
title: 提醒和组件评论
description: 设置通知，当数字超过限值时发邮件给您，并在组件上做批注，在 Chatter 中与同事讨论。
lang: zh
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: 提醒和评论
icon: bell
permalink: "/zh/share-dashboards/how-to-set-alerts-and-comments/"
video: O3VOuWrCsIY
start: 114.7
end: 329.0
moments:
- at: 114
  label: 一个仪表板，很多用户
- at: 133
  label: 在组件上设置通知
- at: 187
  label: 限值以及它保留的筛选
- at: 246
  label: 为经理设置提醒，以及在手机上
- at: 263
  label: 在 Chatter 中批注组件
questions:
- q: 一个 CRM Analytics 用户可以有多少个通知？
  a: 同时十个。每个通知都按计划运行一个查询，所以请让大家只保留真正会据以行动的。
- q: 两个用户对同一个数字设了提醒，结果却不同。为什么？
  a: 通知会保留创建时开启的筛选器。一个可能看的是全公司，另一个只看一个州，行级安全也可能不同。
- q: 任何仪表板组件都能设置通知吗？
  a: 大多数可以，但时间轴和值表格不行。请改用显示该度量的数字或图表。
links:
- title: Trailhead：个性化您的分析
  url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
通知替您检查数字，这样就没人需要每天打开仪表板了。

1. 在查看模式下，打开某个数字或图表的菜单，选择 **Set Notification**。
2. 输入条件，例如金额总和大于 7600 万。
3. 选择检查频率，以及是否只在第一次时发邮件。
4. 保存。测试时用一个很低的限值，让邮件能发出来。

提醒会记住当时开启的筛选器。先按 Oregon 筛选，您盯的就是 Oregon，而不是整个公司。所以每个用户要自己设置。每人最多十个。

在 2021 年，要为经理创建提醒，您得以经理身份登录。现在可以添加有仪表板访问权限的收件人。

同一菜单中的 **Annotate** 用于讨论。写评论，提及某人或某个群组，并附上截图。它也会出现在 Chatter 中。在仪表板构建过程中收集反馈也很好用。
