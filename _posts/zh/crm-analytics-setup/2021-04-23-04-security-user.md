---
title: "Analytics Security User（安全用户）的作用"
description: "Security User 支持配方预览，并为安全谓词读取用户字段，从而决定每个人能看到哪些行。千万不要删除它。"
lang: zh
section: crm-analytics-setup
number: 4
slug: security-user
icon: lock
permalink: /zh/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "配方预览"
  - at: 265
    label: "行级安全谓词"
  - at: 294
    label: "自定义用户字段的访问权限"
questions:
  - q: "什么是安全谓词？"
    a: "安全谓词是数据集上的筛选条件，决定每个用户能看到哪些行。例如，'OwnerId' == \"$User.Id\" 让用户只能看到自己拥有的记录。"
  - q: "Integration User 和 Security User 有什么区别？"
    a: "Integration User 把 Salesforce 数据读入 CRM Analytics。Security User 则为安全谓词读取 User 对象的字段。"
---
