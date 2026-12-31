---
title: 为仪表板创建手机布局
description: 把移动端布局作为仪表板设计的最后一步，去掉手机上不需要的内容，并在 CRM Analytics 移动应用中测试。
lang: zh
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: 手机布局
icon: smartphone
permalink: "/zh/mobile/how-to-create-a-phone-layout/"
video: xX95CqeAAwY
start: 3.9
end: 213.6
moments:
- at: 3
  label: 为什么布局放在最后做
- at: 41
  label: 没有布局时手机上显示什么
- at: 97
  label: 创建手机布局
- at: 120
  label: 删除和移动组件
- at: 142
  label: 在手机上检查
- at: 164
  label: 桌面布局保持不变
questions:
- q: CRM Analytics 如何决定显示哪个仪表板布局？
  a: 它会把设备与每个布局的设备属性进行比较，选匹配属性最多的那个。如果都不匹配，就使用第一个布局，通常是 Default。
- q: 如果从手机布局中删除一个组件，桌面上的也会消失吗？
  a: 不会。它只从这个布局中移除。您可以从未使用组件的列表中把它加回来。
links:
- title: Trailhead：用移动仪表板随时随地使用 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
没有手机布局的仪表板，在手机上照样能打开。应用会自动排列组件，但结果往往很拥挤。

把它放在最后一步做。一旦有了两个布局，新增的图表就要在两个布局里都手动放置。

1. 在编辑模式下，打开顶部的布局菜单，选择 **Manage Layouts**（管理布局）。
2. 为手机新建一个布局并命名。它一开始是默认布局的副本。
3. 去掉手机用户不需要的内容，例如多余的链接或日期筛选器。
4. 移动其余组件并调整大小，把最重要的数字放在最前面。
5. 保存，然后在真实手机的移动应用中打开仪表板。如果看到的还是旧版本，下拉刷新。

在这里删除组件，不会影响桌面布局。

如果手机显示了错误的布局，请检查每个布局的设备属性。匹配属性最多的布局胜出。
