---
title: 数据集安全的四个层次
nav: 四层访问控制
description: 登录、许可证和权限、应用共享，然后是行。当用户看到太多或什么都看不到时，按顺序检查这四层。
lang: zh
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: "/zh/security/the-four-layers-explained/"
video: bMAmFPI1qLY
start: 3.4
end: 134.9
moments:
- at: 3
  label: 登录：您是谁？
- at: 28
  label: 许可证和权限
- at: 68
  label: 应用程序访问
- at: 81
  label: 行访问
- at: 107
  label: 单个字段呢？
questions:
- q: 两个用户打开同一仪表板，看到的总计不同。这是故障吗？
  a: 通常不是。数据集的行级安全只给每个用户他可以看的行，所以总计不同。
- q: 如何对部分 CRM Analytics 用户隐藏一个敏感字段？
  a: 数据集没有字段级安全。把该字段从共享数据集中去掉，另做一个包含它的数据集，放在只有合适的人能打开的应用程序中。
links:
- title: Trailhead：控制访问并保护数据
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
- title: Salesforce：Analytics 安全指南（PDF）
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
CRM Analytics 中的访问权限分四层决定，由外向内。

1. **登录。** 您是 Salesforce 用户并且能登录。
2. **许可证和权限。** 权限集许可证和权限集决定您能做什么，例如查看、探索或构建。
3. **应用程序。** 仪表板、透镜和数据集都放在应用程序里。如果某个应用没有共享给您，您甚至不知道它存在。
4. **行。** 两个人打开同一个仪表板。一个看到 10,000 行，另一个看到 5,000 行。这由数据集的安全设置决定。

当有人报告问题时，按这个顺序检查各层。“我找不到仪表板”是第三层。“仪表板是空的”通常是第四层。

Salesforce 字段级安全不会带到数据集上。如果 Integration User 能读取工资字段，而您把它加入数据集，能访问该数据集的每个人都能看到。这类字段请不要放进去，或放在单独的数据集里。
