---
title: 在数据集上使用 Salesforce 共享规则
nav: 共享继承
description: 共享继承把对象的 Salesforce 共享应用到数据集。了解在哪里开启、它的限制，以及为什么需要备用方案。
lang: zh
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/zh/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: 在 Setup 中开启
- at: 179
  label: 在数据集上设置
- at: 209
  label: 了解限制
- at: 236
  label: 先试它，再写谓词
- at: 249
  label: 两者一起用
questions:
- q: 启用了共享继承的数据集为什么仍需要安全谓词？
  a: 对能访问非常多记录的用户，无法应用共享。对他们由谓词决定，默认值 "false" 会不显示任何行。
- q: 共享继承要生效，数据集必须包含什么？
  a: 它所遵循共享的对象的 Id，例如当 Opportunity 是共享来源时，需要商机 Id。
links:
- title: Salesforce：Analytics 安全指南（PDF）
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
您的 Salesforce 管理员已经决定了谁能看到哪个商机。共享继承让数据集遵循这些规则，您不必重写一遍。

在两个地方开启：

1. 在 Setup 中打开 **Analytics**，再打开 **Settings**，选中 **Inherit sharing from Salesforce**。新组织中默认已开启。
2. 编辑数据集，选择**共享来源**，例如 Opportunity。数据集中必须有该对象的 Id。

如果使用数据同步，还要在 **Connect** 下为该对象开启共享。

它并非适合所有情况。只支持部分对象，能看到非常多记录的用户也不在覆盖范围内。视频说大约 3,000 行，请查看当前限制。作业时间也会稍长一些。

对未覆盖的用户，安全谓词接手。有共享时它的默认值是 `false`，意思是没有任何行。所以经理可能看到空仪表板，而他的团队能看到数据。请为他们写一个真正的谓词。
