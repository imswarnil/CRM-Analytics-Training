---
title: 用绑定过滤 SOQL 查询
description: 把仪表板中选的值传给实时 SOQL 查询。join 函数构建 WHERE 子句需要的带引号列表。
lang: zh
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: 过滤 SOQL 查询
icon: plug-zap
permalink: "/zh/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: 认出 SOQL 步骤
- at: 885
  label: 带绑定的 WHERE 子句
- at: 912
  label: column 函数返回什么
- at: 928
  label: join 添加引号和逗号
- at: 966
  label: 实时数据和数据集可能不同
questions:
- q: 为什么 column 配 asObject 在 SOQL 查询里不行？
  a: SOQL 查询是文本，需要单引号内、逗号分隔的值。join 函数从列表构建该文本。
- q: 直接查询显示的阶段比旁边的数据集图表少。是 bug 吗？
  a: 不一定。直接查询读实时记录，而数据集停在上次运行时。某阶段之后可能变了。
snippets:
- title: 跟随选择的 SOQL 查询
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: join 做什么
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: 数据操作函数
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
直接查询直达 Salesforce，所以文本必须是正确的 SOQL。绑定得到的列表不是。值需要单引号和逗号。

`join` 做这件事。它接收列表并在项间放一个记号。用 `','` 作记号时，三个阶段变成一段中间带引号的文本。首尾引号您自己打在绑定两侧。

1. `column` 收集选中的阶段名。
2. `join` 在它们之间放记号。
3. `asString` 把结果写入查询。

什么都没选时查询没有有用的值。把源设为必填选择，或加默认值。

示例中选了三个阶段，只返回两个。数据集比实时记录旧。告诉用户哪些图表是实时的，否则他们会报告错误。

还有较新的函数 `asSQLWhere`，能为 SOQL 写出完整条件。
