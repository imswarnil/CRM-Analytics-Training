---
title: 什么是 XMD 文件？
nav: XMD 保存什么
description: XMD 文件保存一个数据集的标签、颜色、数字格式和默认列。看看透镜中的 Fields 面板如何帮您修改它。
lang: zh
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/zh/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: 每个数据集一个 XMD
- at: 16
  label: 通过 Fields 面板编辑
- at: 28
  label: 您需要的权限
- at: 42
  label: 标签、颜色和格式
questions:
- q: 修改数据集的 XMD 一定要写 JSON 吗？
  a: 很少需要。透镜中的 Fields 面板能完成大部分工作。其余的要编辑文件，例如从字段列表中隐藏某个字段。
- q: 您上传的 XMD 文件里只有一个新标签。其他设置会怎样？
  a: 会丢失。上传会替换数据集的全部自定义设置，所以请先下载当前文件，修改后再上传整个文件。
- q: 在 XMD 中隐藏字段能保护它吗？
  a: 不能。它只是从字段列表中消失。人们仍然可以在 SAQL、仪表板 JSON 或 API 中使用它。
snippets:
- title: 为一个度量设置标签和货币格式
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: Salesforce Developers：为数据集配置 XMD
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: Salesforce Developers：设置字段和值的格式
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD 是 extended metadata（扩展元数据）的缩写。每个数据集都有自己的 XMD 文件，这是一个 JSON 文件，描述字段如何显示。数据本身不会改变。

它保存：

- 字段和值的标签
- 值的颜色，例如 Closed Won 用绿色
- 数字格式，也包括您在查询中计算出的度量
- 值表格的默认列

做这些不需要打开文件。在透镜中探索数据集，打开 **Fields** 进行修改。CRM Analytics 会把它写入 XMD。仪表板里的查询编辑器没有这个功能，所以请到透镜中操作。

其他设置请打开数据集的编辑页面，下载 XMD，用文本编辑器修改后再上传。您需要编辑数据流或上传外部数据的权限。

上传会替换整个文件。如果您的版本无效，格式会恢复为默认值。请保留最后一个正确版本的副本。
