---
title: "CRM Analytics 权限集详解"
description: "Manage Analytics 提供完整的管理员权限。较小的权限集可以只允许查看、下载数据或构建仪表板。"
lang: zh
section: crm-analytics-setup
number: 2
slug: permission-sets
nav: "权限集"
icon: shield-check
permalink: /zh/crm-analytics-setup/permission-sets/
video: "0UrasqsdHXU"
start: 72
end: 124
moments:
  - at: 72
    label: "权限决定用户能做什么"
  - at: 90
    label: "Manage Analytics 是管理员权限"
  - at: 106
    label: "适合其他角色的小权限集"
questions:
  - q: "Manage Analytics 和 Use Analytics 有什么区别？"
    a: "Manage Analytics 面向管理员，包括数据作业和设置。Use Analytics 让用户打开共享给自己的内容。"
  - q: "您会如何为查看者、构建者和管理员设置访问权限？"
    a: "为每个角色创建一个权限集。查看者使用分析内容，构建者还能创建应用程序和仪表板，管理员管理一切。每个人只分配所需的那一个。"
---
许可证让用户拥有产品，权限集说明用户能用它做什么。您可以把多个权限放进一个权限集，也可以让权限集保持很小。

三个典型级别：

- **管理员**：Manage Analytics。仅这一个权限就能控制整个产品，所以应该只有少数人拥有。
- **构建者**：创建和编辑仪表板的权限。
- **查看者**：Use Analytics，也许再加上下载数据的权限。

在项目开始时就确定这些权限集，并写下每一个包含哪些人。等大家用惯了再收回权限，会很费劲。

常见的错误是给所有人 Manage Analytics，因为这样所有访问问题都会消失。但每个用户也因此都能更改数据作业和设置。下载权限也要谨慎，因为文件一旦离开系统，就不再受系统保护。
