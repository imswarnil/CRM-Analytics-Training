---
title: 用 Shield 加密数据集
nav: 用 Shield 加密
description: 如果公司有 Salesforce Shield，数据集可以静态加密。它们使用自己的密钥，旧密钥会保留以读取旧数据集。
lang: zh
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/zh/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: 您需要 Shield
- at: 231
  label: 数据集使用单独的密钥
- at: 245
  label: 密钥更换后会怎样
questions:
- q: Shield 加密能控制用户看到哪些行吗？
  a: 不能。它保护存储的数据，防止有人拿到文件。用户能看到什么仍由权限、应用共享和安全谓词决定。
- q: 创建新的加密密钥后，旧数据集会怎样？
  a: 旧密钥会归档而不是删除，所以用它加密的数据集仍可读取。新数据用新密钥加密。
links:
- title: Trailhead：开始使用 Shield Platform Encryption
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
有些公司（例如银行和医院）必须用自己控制的密钥加密存储的数据。CRM Analytics 通过 **Shield Platform Encryption** 为数据集提供支持，这是一个付费的 Salesforce 产品。

有了 Shield，您在 Setup 中为 Analytics 创建一个密钥。它与普通 Salesforce 字段的密钥分开，所以打开一个不会打开另一个。

密钥以后可以更换。假设有十个数据集是用旧密钥写入的。旧密钥留在归档中，所以十个都还能打开。更换之后写入的数据使用新密钥。只要某个数据集还需要旧密钥，就绝不要销毁它，因为没有密钥，数据就读不出来。

不要混淆加密和访问控制。加密保护存储中的文件。能打开数据集的用户看到的是正常、可读的值。要对用户隐藏行，仍然需要共享设置或安全谓词。
