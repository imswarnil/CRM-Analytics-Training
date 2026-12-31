---
title: 用模板安装 Sales Analytics 应用程序
nav: 安装 Sales Analytics
description: 在练习组织中创建 Sales Analytics 应用程序：打开模板、通过检查、选择 Basic 或 Custom，然后等待数据加载。
lang: zh
section: apps
number: 2
slug: how-to-install-sales-analytics
icon: download
permalink: "/zh/apps/how-to-install-sales-analytics/"
video: VpHRUao0AF0
start: 170.7
end: 311.0
moments:
- at: 170
  label: 从模板创建应用程序
- at: 212
  label: 阅读概述
- at: 236
  label: 值得借鉴的仪表板
- at: 250
  label: 组织检查
- at: 262
  label: Basic 还是 Custom
- at: 286
  label: 命名并等待
questions:
- q: 创建 Sales 应用程序时，Basic 和 Custom 有什么区别？
  a: Basic 使用标准设置，不再多问。Custom 会打开一个向导，让您选择与组织相符的对象、字段和选项。
- q: 用模板创建应用程序时失败了。您检查什么？
  a: 阅读创建日志或邮件中的消息。常见原因是 Integration User 无法读取模板需要的某个字段，或者组织缺少所需数据。
links:
- title: Trailhead：创建 CRM Analytics 应用程序
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
后面的一些练习需要 Sales 应用程序，请把它安装到您的练习组织中。

1. 在 Analytics Studio 中，选择 **Create**，然后选 **App**。
2. 这次不选空白应用，而是选一个模板：**Sales Analytics**。
3. 阅读概述。它列出所使用的对象，并展示您将得到的仪表板。
4. 让它检查您的组织。免费开发者组织有标准字段，一般都能通过。
5. 练习时选 **Basic**。**Custom** 会询问您用哪些对象和字段，在真实组织中是更好的选择。
6. 给应用程序命名并创建。

创建在后台运行，会生成很多数据集和仪表板。

等待时，看看主仪表板的预览：顶部是关键数字和小图表，下面是通往明细页面的链接。它读起来像一个网页，这种布局您可以借鉴。

在公司组织中，请先在沙盒里做。新数据会计入您的限额。
