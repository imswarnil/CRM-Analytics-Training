---
title: 通过 API 获取预测：分数、原因、改进
nav: 通过 API 预测
description: 另一个系统把字段值发给 Salesforce 并拿回预测。看请求以及获取原因和改进所需的设置。
lang: zh
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/zh/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: 使用预测的第三种方式
- at: 1010
  label: 发送字段，得到答案
- at: 1023
  label: 数据流不返回什么
- at: 1039
  label: 在哪里找文档
- at: 1068
  label: 三种方式汇总
questions:
- q: 您的 API 调用返回分数但没有原因。为什么？
  a: 自 API 版本 50.0 起默认只返回预测。在设置中请求更多：maxMiddleValues 取主要原因，maxPrescriptions 取改进建议。
- q: 一个 API 请求能给多少条 Salesforce 记录打分？
  a: 最多 200 个记录 ID。更多就拆成几个请求或用批量打分作业。
snippets:
- title: 请求 POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: Trailhead：用 REST 请求获取预测
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
网店或规划工具可以用同一预测。它向 Salesforce 发请求，带三样：预测 ID、列名，以及一行或多行值。回答每行一个预测，顺序相同。

如果预测属于该对象，也可以发 Salesforce 记录的 ID。那样 Salesforce 自己读值。

API 能返回分数、主要原因和建议改进。后两项要在设置中请求。本视频中的数据流只给分数。

您需要含 Einstein Discovery 的许可证，以及一位开发人员构建调用。

现在您知道全部三种方式：

- **记录页面**，用于对一条记录的决策
- **数据集**，用于列表、仪表板和安静测试
- **API**，用于 Salesforce 之外的一切

它们可用同一模型，所以训练一次，选适合用户的位置。
