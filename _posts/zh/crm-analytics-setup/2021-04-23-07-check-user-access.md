---
title: "检查用户的 CRM Analytics 访问权限"
description: "在“设置”中打开用户，检查两个列表：权限集许可证分配和权限集分配。用户必须两者都有。"
lang: zh
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "检查用户权限"
icon: user-check
permalink: /zh/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "在“设置”中打开用户"
  - at: 457
    label: "检查许可证"
  - at: 487
    label: "检查权限集"
questions:
  - q: "用户有许可证却看不到仪表板，您会检查什么？"
    a: "先检查权限集，再看应用程序是否已共享给该用户，最后检查数据集上的安全谓词，它有可能把所有行都隐藏了。"
  - q: "如何一次为 200 个用户开通访问权限？"
    a: "打开权限集，选择 Manage Assignments，然后同时选中多个用户。如果名单更长，可以用 Data Loader 导入分配记录。"
snippets:
  - title: "SOQL：该用户有哪些许可证？"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL：该用户有哪些权限集？"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
如果有人说分析功能用不了，先从他的用户记录查起。

1. 在“设置”中打开 Users，点击该用户的姓名。
2. 找到 **Permission Set License Assignments**（权限集许可证分配）。这里应该有 CRM Analytics Plus。视频中的用户还有一个 Sales Analytics 许可证，它只适用于一个现成的应用程序，并不是完整产品。
3. 找到 **Permission Set Assignments**（权限集分配）。至少应该列出一个包含 Analytics 权限的权限集。
4. 点击某个权限集，打开 System Permissions，向下滚动，看看勾选了哪些 Analytics 权限。默认的管理员权限集勾选了其中大部分。

最常见的情况是有许可证却没有权限集。只有许可证是不够的。

也要留意相反的问题。默认的管理员权限集分配起来很方便，但控制范围非常大。如果查看者拥有它，请换成更小的权限集。用户很多时，用“代码片段”标签页中的查询比逐个点击更快。
