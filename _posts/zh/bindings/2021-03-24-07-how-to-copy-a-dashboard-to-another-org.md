---
title: 用 JSON 把仪表板复制到另一个组织
description: 手动把仪表板搬到另一个组织：加载数据集、找到新 ID、在 JSON 中替换旧 ID，再粘贴到空白仪表板。
lang: zh
section: bindings
number: 7
slug: how-to-copy-a-dashboard-to-another-org
nav: 复制仪表板
icon: copy
permalink: "/zh/bindings/how-to-copy-a-dashboard-to-another-org/"
video: cTMxqvR6Txc
start: 0.2
end: 298.6
moments:
- at: 0
  label: 计划概要
- at: 54
  label: 从 CSV 文件创建数据集
- at: 120
  label: 为什么数据集 ID 是问题
- at: 148
  label: 在自己组织中找 ID
- at: 205
  label: 处处替换旧 ID
- at: 268
  label: 粘贴到空白仪表板
questions:
- q: 粘贴的仪表板每个组件都报错。先检查什么？
  a: 检查 JSON 中的数据集 ID 和名称。每个组织 ID 不同，所以旧的指向空处。
- q: 如何为仪表板 JSON 找到数据集 ID？
  a: 在任意仪表板中对该数据集做一个小查询并打开 JSON。底部的 datasets 部分显示名称和 ID。
snippets:
- title: 在文件中搜索什么
  lang: json
  code: |
    "datasets": [
      {
        "id": "0FbXX0000000001CAA",
        "label": "Sample Data Bindings 101",
        "name": "Sample_Data_Bindings_101"
      }
    ]
---
绑定练习仪表板来自另一个组织。您可以手动搬到自己的组织。

1. 从 CSV 文件创建数据集。保留建议名称，这样只有 ID 不同。
2. 在 JSON 编辑器中打开仪表板文件。
3. 在您的组织做空白仪表板，对新数据集添加一个查询并打开它的 JSON。
4. 从该文件底部复制数据集 ID。
5. 在编辑器中把旧 ID 的每一处换成新的。再搜一次确认没有遗留。
6. 复制整个文件，粘贴覆盖空白仪表板的 JSON 并选 Done。

ID 由各组织生成，且出现在每个查询中。所以漏掉一处就会有一个组件坏掉。

这适合练习或单个仪表板。真正发布时用变更集或其他部署工具，免得依赖复制粘贴。
