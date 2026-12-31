---
title: "Analytics Integration User（集成用户）的作用"
description: "CRM Analytics 以 Integration User 的身份读取 Salesforce 数据。请授予它自定义对象和字段的读取权限，并且千万不要删除它。"
lang: zh
section: crm-analytics-setup
number: 3
slug: integration-user
icon: plug
permalink: /zh/crm-analytics-setup/integration-user/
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
---
