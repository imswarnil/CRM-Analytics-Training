---
title: "Analytics Security User（安全用户）的作用"
description: "Security User 支持配方预览，并为安全谓词读取用户字段，从而决定每个人能看到哪些行。千万不要删除它。"
lang: zh
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Security User"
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
snippets:
  - title: "安全谓词：只显示我自己的记录"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "安全谓词：我的记录，或我所在区域的记录"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead：CRM Analytics 的数据安全"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User 是 Salesforce 创建的第二个特殊用户。视频中介绍了它的两项工作。

第一项是配方预览。构建配方时，每一步都能看到示例行，Ziad 解释说这些行就是由这个用户读取的。

第二项更重要：行级安全。**安全谓词**是数据集上的筛选条件，它把数据中的一列与当前查看者的某个字段进行比较。所以两个人打开同一个仪表板，一个人看到 1,000 行，另一个人看到 2,000 行。

为了进行比较，CRM Analytics 通过 Security User 读取 User 对象。标准用户字段可以直接使用。如果谓词用到自定义字段，例如用户所在的区域，请先授予 Security User 该字段的读取权限。

千万不要删除这个用户。“代码片段”标签页中有两个谓词可以作为起点。左边是数据集的列，右边是用户字段。
