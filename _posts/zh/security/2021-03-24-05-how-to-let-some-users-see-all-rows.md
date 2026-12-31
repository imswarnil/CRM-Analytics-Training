---
title: 让部分用户看到数据集的所有行
nav: 能看全部的用户
description: 不改角色就给十个人完全访问权限：用户上一个字段、数据集中一个常量字段，加上谓词中多一行。
lang: zh
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/zh/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: 谁需要看到全部
- at: 501
  label: 给 User 对象添加字段
- at: 537
  label: 为十个人设置
- at: 549
  label: 给每一行添加相同的值
questions:
- q: 一个在角色层次中很低的分析师必须看到所有行。不建新角色怎么做？
  a: 在 User 上添加一个标记这类人员的字段，在每一行添加一个值相同的常量字段，并在谓词中加一个比较两者的“或”条件。
- q: 谓词用了 User 上的自定义字段，现在查询失败。您检查什么？
  a: Analytics Cloud Security User 需要该字段的读取权限，因为 CRM Analytics 用这个用户读取它。
snippets:
- title: 负责人、角色层次结构或完全访问
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
大多数公司里，有少数人虽然不在高层却必须看到全部：运营分析师、财务伙伴、管理员。不要为此在角色层次中移动他们。用一个标记。

1. 给 **User** 对象添加字段，例如 `See_All_Data__c`。
2. 为这十个人设为 `Yes`，其他人留空。
3. 在配方或数据流中，给**每一**行添加字段 `SeeAll`，值为 `Yes`。
4. 给谓词添加第三个条件：该行的 `SeeAll` 等于用户的 `See_All_Data__c`。

每一行都是 Yes。对这十个人，条件在每一行都成立，所以他们看到全部。对其他人不成立，仍像以前一样由负责人和角色条件决定。

给 Security User 这个新字段的读取权限，否则谓词读不到它。

更改标记后，该用户需要注销再重新登录。这个值每个会话读取一次。
