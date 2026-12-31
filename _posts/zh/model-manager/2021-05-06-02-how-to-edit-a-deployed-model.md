---
title: 编辑已部署的模型并查找预测 ID
nav: 编辑模型设置
description: 在 Model Manager 中修复缺失的列、停用模型、打开背后的故事并复制预测 ID，无需重新部署。
lang: zh
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/zh/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: 阅读预测列表
- at: 170
  label: 在字段映射中修复缺失的列
- at: 200
  label: 停用模型或打开其故事
- at: 256
  label: 复制预测 ID
- at: 271
  label: 给记录打分与每日限额
questions:
- q: 从 Apex 或 REST 调用预测所需的 ID 在哪里找？
  a: 在 Model Manager 中打开该预测的设置。预测定义 ID 就显示在那里，以 1OR 开头。
- q: 某个预测显示缺少列的警告。您先检查什么？
  a: 字段映射。可能某个模型列没有映射，或映射到的 Salesforce 字段是空的或改了名。在设置中更正映射，而不是重新部署。
- q: 什么是终止状态（terminal state）？
  a: 表示记录已经结束的条件，例如商机上的 Closed 等于 true。只有结束的记录才有可与预测比较的真实结果。
snippets:
- title: 通过 REST 请求预测（POST .../smartdatadiscovery/predict）
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: Trailhead：用 REST 请求获取预测
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
点击一个预测可以看到它的模型。如果有多个，编号表示尝试它们的顺序。

设置分两组，人们常把它们搞混：

1. **模型设置**包含字段映射、分段筛选器和可操作变量。当警告说缺少某列时，到这里处理。
2. **预测设置**包含对象、接收分数的字段，以及终止状态。

模型旁边的菜单还可以停用它，或打开生成它的故事。几个月后您看到一个模型、又没人记得它是怎么做的时候，这很有用。视频里说“故事”（story）的地方，Salesforce 现在大多改叫“模型”（model）。

预测设置还显示预测 ID。当开发人员想通过 API 调用预测时，复制给他。

您也可以在这里给记录打分。每 24 小时有一个限额。如果大型作业达到限额，打分会暂停，第二天继续。
