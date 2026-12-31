---
title: 在 Salesforce 移动应用中显示仪表板
description: 把记录页面切换到手机视图，再次添加仪表板组件并设置筛选器。应用随后使用仪表板的移动布局。
lang: zh
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: 放到手机页面
icon: tablet-smartphone
permalink: "/zh/embed-dashboards/how-to-show-one-in-the-salesforce-app/"
video: keuwXKOcp1g
start: 435.9
end: 643.6
moments:
- at: 435
  label: 桌面和手机是分开的
- at: 452
  label: Salesforce 应用还是 Analytics 应用？
- at: 502
  label: 把组件添加到手机页面
- at: 535
  label: 使用移动布局
- at: 570
  label: iOS 和 Android 布局
- at: 596
  label: 检查结果
questions:
- q: 仪表板在电脑的客户页面上有，手机上却没有。为什么？
  a: 页面的手机视图是单独设置的。把 Lightning App Builder 切换到手机，在那里添加组件并重新设置筛选器。
- q: Salesforce 移动应用中出现哪个仪表板布局？
  a: 设备属性与手机匹配的布局。Lightning App Builder 中的预览可能显示另一个，所以请在真机上检查。
---
您添加到桌面页面的仪表板不会自动出现在手机上。手机视图需要单独设置。

先弄清楚您指哪个应用。**CRM Analytics 应用**用于探索仪表板和数据。**Salesforce 应用**是大家处理记录的地方。这里仪表板出现在 Salesforce 应用内的客户页面上，用户可以点按和展开图表，但能做的比 Analytics 应用少。

1. 编辑客户页面，把视图从桌面切换到手机。
2. 把仪表板组件拖到手机页面上。
3. 再次添加筛选器，每个数据集一个。它们不会从桌面复制过来。
4. 保存，并在真机上检查。

如果仪表板有移动布局，手机会使用它，虽然页面编辑器可能显示桌面布局。可以为每个布局设置平台，让 iOS 和 Android 各用一个。

然后打开一个客户，确认只显示它的商机。
