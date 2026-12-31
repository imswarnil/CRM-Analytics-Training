---
title: 用变更集把仪表板迁移到生产环境
nav: 变更集
description: 变更集是把 CRM Analytics 仪表板从沙盒迁到生产环境的简单方法。看看 Metadata API 有哪些要您手动修。
lang: zh
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/zh/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: 迁移工作成果的方法
- at: 38
  label: 数据集 Id 不同
- at: 78
  label: 带上数据集 XMD
- at: 90
  label: 条件格式是单独的
questions:
- q: 仪表板在沙盒中正常，把 JSON 复制到生产环境后报错。为什么？
  a: JSON 中可能包含沙盒数据集的 Id。生产环境中同一数据集有另一个 Id，所以必须替换。
- q: 您部署了仪表板和它的数据流，但图表是空的。还剩什么要做？
  a: 在生产环境运行数据同步和数据流或配方。部署迁移的是定义，不是数据集的行。
links:
- title: Salesforce Developers：XMD 的打包注意事项
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
您在沙盒中做了一个仪表板，想把它放到生产环境。常见方式有两种。

对大多数团队来说，**变更集**是更稳妥的选择。您在 Setup 中挑选资产，上传，再到另一个组织部署。上传前查看依赖关系，因为没有数据集和填充它的作业，仪表板毫无用处。

**Metadata API** 或复制 JSON 给您更多控制，但要手动修的也更多：

- 仪表板 JSON 中可能含有数据集 Id。生产环境中的 Id 不同，所以要查找并替换。
- 数据集的 XMD（含标签、格式和颜色）也要迁移。
- 仪表板自己的 XMD 保存条件格式。如果忘了它，仪表板能用，但颜色没了。

两种方式都不迁移数据。部署后，请在生产环境运行同步以及配方或数据流。

分享应用之前，检查生产环境中每个数据集的安全谓词。
