---
title: computeExpression：在数据流中添加字段
description: 在数据流中添加 computeExpression 节点，用 SAQL case 语句给销售阶段编号，让图表按团队销售顺序排列。
lang: zh
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: 添加计算字段
icon: calculator
permalink: "/zh/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: 选择节点放在哪里
- at: 750
  label: 命名节点并选择来源
- at: 764
  label: Merge with source 是什么意思
- at: 790
  label: 编写阶段顺序字段
- at: 846
  label: 粘贴之前先测试 SAQL
questions:
- q: computeExpression 节点中的 Merge with source 做什么？
  a: 开启时，输出包含全部输入字段加新字段。关闭时，只有新字段传到下一个节点。
- q: 为什么把 case 语句放在数据流而不是仪表板？
  a: 数据加载时只算一次，所有透镜和仪表板用同一规则。放在仪表板里则每次查询都运行，还会复制到多处。
snippets:
- title: 给销售阶段编号
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
computeExpression 节点一次处理一行。这里它给每个阶段名加编号，因为图表按字母排序文本，而不是按销售流程。

1. 找到 register 节点前的最后一个节点，记住它的名字。下一步要用。
2. 添加 compute expression 节点，选那个节点作为来源。
3. 保持 **Merge with source** 开启，否则原字段会消失。
4. 添加字段，类型设为 Text，粘贴 `case` 表达式。
5. 保存。

把节点放在您使用其字段的每个 augment 之后。客户上的字段在连接客户之前并不存在。

输入框不检查您的 SAQL。错误要到数据流运行时才出现。先在透镜的 SAQL 编辑器中试这个表达式，再复制过来。

总是写 `else`，这样明年新增的阶段也能得到一个值。
