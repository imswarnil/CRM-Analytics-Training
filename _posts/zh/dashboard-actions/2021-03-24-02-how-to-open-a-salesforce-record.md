---
title: 从仪表板打开 Salesforce 记录
description: 为商机名称设置操作：选择对象、保存记录 ID 的数据集字段，以及用户能否打开记录或运行快速操作。
lang: zh
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: 打开记录
icon: external-link
permalink: "/zh/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: 选择用户点击的字段
- at: 183
  label: 选择要打开的对象
- at: 197
  label: 数据集必须包含记录 ID
- at: 223
  label: 显示字段
- at: 247
  label: 打开记录或运行快速操作
questions:
- q: 某个操作什么都打不开，或打开了错误的记录。您先检查什么？
  a: 检查操作设置中的记录 ID 字段。它必须保存您所选对象的 ID，例如 Opportunity 对应 Opportunity ID。
- q: 用户没有某条记录的访问权限，能通过仪表板操作编辑它吗？
  a: 不能。操作以用户自己的 Salesforce 访问权限运行。如果他们在 Salesforce 中打不开或改不了这条记录，操作也改变不了。
snippets:
- title: 商机名称的设置
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
目标是：只要有人看到一个商机名称，就能跳到那个商机。

在 **Configure Actions** 中，选择字段 Name，填写面板：

1. **Salesforce object**：您想打开的记录类型，这里是 Opportunity。
2. **Record ID field**：数据集中保存该记录 ID 的字段，这里是 Opportunity ID。
3. **Display fields**：当用户需要在多条记录中选择时显示什么。这里一个名称只对应一个商机，所以只要名称就够了。
4. **Open Salesforce record**：打开它。
5. **Perform Salesforce actions**：允许该对象的所有快速操作，或挑选几个。

此外还有针对多个组织中的记录，以及带数据行取值的自定义 URL 的选项。

大多数失败都出在 ID 上。如果配方为了节省空间去掉了 Opportunity ID，操作就没有东西可打开。即使没有图表显示它，也要在数据集中保留 ID 字段。
