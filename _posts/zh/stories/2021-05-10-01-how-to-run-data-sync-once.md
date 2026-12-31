---
title: 做第一个 Einstein 练习前先运行一次数据同步
nav: 运行一次数据同步
description: 在练习组织中，先在 Data Manager 运行一次数据同步，让 Daily Sales 对象在 CRM Analytics 中有数据，再用它创建数据集。
lang: zh
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/zh/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: 练习组织要做的一步
- at: 104
  label: 登录并打开 Analytics Studio
- at: 123
  label: 打开 Data Manager
- at: 140
  label: 检查 Daily Sales 对象
- at: 154
  label: 现在运行同步
questions:
- q: CRM Analytics 中的数据同步做什么？
  a: 它把数据从 Salesforce 对象复制到 CRM Analytics。配方和数据流随后可以使用同步的副本。
- q: 连接中有某个对象，但它在 CRM Analytics 中没有数据。您检查什么？
  a: 检查它是否运行过同步。如果没有，运行该连接并等作业完成。
---
在新的练习组织中，这一步很重要。自定义对象 **Daily Sales** 及其记录已经在那里，但 CRM Analytics 可能还没有复制它们。

1. 用您的练习组织用户在 login.salesforce.com 登录。
2. 打开 Analytics Studio，进入 **Data Manager**。
3. 查看连接，找到 Daily Sales 对象。检查它是否运行过。
4. 如果没有，现在运行整个连接。它会同步其中的所有对象。

做这个练习只需运行一次，而且仅在您没有为之前的练习（如仪表板或数据集）运行过时才需要。同步可以在后台运行，您同时在 Salesforce 中查看记录。

如果跳过它，构建数据集时该对象可能看起来是空的。2021 年以来界面有变化，所以 Data Manager 中的名称可能略有不同。
