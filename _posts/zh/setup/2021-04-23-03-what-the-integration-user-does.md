---
title: "Analytics Integration User（集成用户）的作用"
description: "CRM Analytics 以 Integration User 的身份读取 Salesforce 数据。请授予它自定义对象和字段的读取权限，并且千万不要删除它。"
lang: zh
section: setup
number: 3
slug: what-the-integration-user-does
nav: "Integration User"
icon: plug
permalink: /zh/setup/what-the-integration-user-does/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "谁在读取您的 Salesforce 数据"
  - at: 160
    label: "授予自定义字段的访问权限"
  - at: 190
    label: "它的语言决定数据值的语言"
questions:
  - q: "数据同步因为无法读取某个字段而失败，可能是什么原因？"
    a: "Integration User 没有该字段的读取权限。授予它字段级访问权限，然后重新运行数据同步。"
  - q: "Integration User 能读取很多记录，如何保护数据隐私？"
    a: "它的访问权限只决定哪些数据会进来。要限制每个人能看到的内容，请使用应用程序共享和数据集上的行级安全。"
links:
  - title: "Trailhead：CRM Analytics 的数据安全"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
CRM Analytics 从 Salesforce 复制数据时，需要一个用户来读取数据，这就是 Analytics Integration User。它由 Salesforce 自动创建。不要删除它，否则数据加载会停止工作。

默认情况下，它可以读取大多数标准对象和字段，但不会自动看到您的自定义内容。添加自定义对象或字段时：

1. 授予 Integration User 该对象的读取权限。
2. 通过字段级安全，授予它每个字段的读取权限。
3. 重新运行同步，并查看有没有警告。

如果同步报错说读不到某个字段，而您自己明明能看到，首先就要检查这里。您自己的访问权限在这里不起作用。

这个用户还有一个让人意外的作用：它的语言决定所加载**数据值**的语言，例如业务机会阶段。如果阶段显示为英语，而您想要的是西班牙语，请检查这个用户的语言和区域设置。仪表板的标题和表头与它无关。
