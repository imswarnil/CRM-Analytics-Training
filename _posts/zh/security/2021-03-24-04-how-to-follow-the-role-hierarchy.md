---
title: 结合角色层次结构的安全谓词
nav: 角色层次结构
description: 让经理看到下属所有人的记录。flatten 步骤列出每个负责人之上的所有角色，谓词查找您的角色。
lang: zh
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/zh/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: 您的角色在路径中
- at: 424
  label: 销售人员看到什么
- at: 436
  label: 经理看到什么
- at: 462
  label: 最高角色看到什么
questions:
- q: 如何让经理在数据集中看到整个团队的商机？
  a: 对 UserRole 对象做 flatten，让每个负责人带有他之上所有角色的列表，加到数据集中，再在谓词中把该列表与 $User.UserRoleId 比较。
- q: 在数据流中，flatten 用来做什么？
  a: 用于层次结构，例如角色。它逐级向上，保存每条记录的所有父级：一个供筛选用的多值字段，以及一个可阅读的路径。
snippets:
- title: 自己的记录，或下级角色的记录
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: 在数据流中展开角色层次结构
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: Salesforce：Analytics 安全指南（PDF）
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
经理应该看到自己的记录和所有下属的记录。只判断负责人做不到，因为数据行知道它的负责人，却不知道负责人的经理。

所以数据集还需要一个字段：负责人之上所有角色的列表。**flatten** 步骤从 Salesforce 角色层次结构生成它，作业再通过负责人把它加到每一行。

然后谓词有两个条件，用“或”连接：

- 该行属于我，或者
- 我的角色在负责人之上的角色列表中。

看一个小团队：Zoe 汇报给 Victor，Victor 汇报给 Maria。Zoe 只看到自己的交易。Victor 看到自己的和 Zoe 的。Maria 名下什么都没有，却能看到全部，因为她的角色在每个负责人之上。

保留第一个条件。没有它，销售人员可能看不到自己的交易。
