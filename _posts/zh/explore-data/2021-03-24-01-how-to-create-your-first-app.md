---
title: 添加 Analytics 标签页并创建第一个应用程序
nav: 标签页和应用
description: 把 Analytics 标签页放到 Salesforce 应用中让用户找得到，然后创建空白应用程序存放工作内容并控制谁能打开。
lang: zh
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/zh/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: Sales 中没有这个标签页
- at: 55
  label: 把它添加到导航栏
- at: 85
  label: 创建空白应用程序
- at: 131
  label: 共享应用程序
questions:
- q: 用户说在 Salesforce 里找不到 CRM Analytics。您检查什么？
  a: 先检查他们的许可证和权限集。然后把 Analytics 标签页添加到他们使用的 Lightning 应用，或在 App Launcher 中给他们指出 Analytics Studio。
- q: 把应用程序共享给某个角色会怎样？
  a: 该角色的人能以您给的访问级别打开应用中的仪表板、透镜和数据集。数据集上的行级安全仍限制他们能看到哪些行。
links:
- title: Trailhead：创建 CRM Analytics 应用程序
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
大多数用户不会到 App Launcher 里找分析工具。请把它放到他们本来就工作的地方：

1. 打开他们使用的 Salesforce 应用，例如 Sales。
2. 选择导航栏末尾的铅笔图标。
3. 添加 **Analytics**，在列表中拖到靠前位置并保存。

这只改变您自己的导航栏。要让所有人都有这个标签页，需要管理员在 App Manager 中把它添加到应用里。

接下来给您的工作找个地方。在 Analytics Studio 中选择 **Create**，然后 **App**，再选空白应用，并命名。它一开始是空的。以后会放数据集、透镜和仪表板。

应用程序不只是文件夹。它的 **Share** 按钮决定谁能进来：单个用户、组或 Salesforce 中的角色。没有访问权限的人不会看到错误。应用只是不在他的列表里，所以“我看不到仪表板”常常意味着“这个应用没有共享给我”。

围绕使用者来规划应用程序，而不是围绕数据集。
