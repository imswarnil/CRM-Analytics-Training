---
title: 安全谓词：用户只看到自己的记录
nav: 只看自己的记录
description: 安全谓词是在每个查询上运行的筛选器。把负责人 Id 与登录用户比较，每个人只看到自己的行。
lang: zh
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/zh/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: 谓词放在哪里
- at: 301
  label: 向销售应用学习
- at: 326
  label: 固定筛选器
- at: 338
  label: 只看您拥有的记录
- at: 367
  label: 谁看到哪一行
questions:
- q: 安全谓词如何决定用户得到哪些行？
  a: 它是存在数据集上、添加到每个查询的筛选器。只有当条件对提问的用户成立时，该行才返回。
- q: 您在数据流中改了谓词，但数据集上什么都没变。为什么？
  a: 作业中的谓词只在数据集首次创建时使用。之后必须在数据集本身上修改。
snippets:
- title: 只有负责人能看到该行
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 固定筛选器：所有人只看一个国家
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: Salesforce：Analytics 安全指南（PDF）
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
安全谓词是数据集上任何人都关不掉的筛选器。读取该数据集的每个透镜和仪表板都会带上它。

要查看或修改，编辑数据集，找到安全谓词字段。如果您有 Sales Analytics 应用，打开它的某个数据集。它们带有可以学习的可运行示例。

有两种简单类型：

- **固定筛选器。** 所有人只看到特定的行，例如一个国家。很少用。
- **记录归属。** 把该行的 `OwnerId` 与登录者的 Id 比较。您拥有两个商机就看到两个，没有就什么都看不到。

查询运行时，`$User.Id` 会为每个用户填入，所以一行对所有人都适用。

有个陷阱：数据集已经存在时，配方或数据流里的新谓词不起作用。要在数据集上改，作业里也改。
