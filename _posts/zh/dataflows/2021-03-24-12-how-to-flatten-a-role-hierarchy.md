---
title: 展开角色层次结构：工作原理
description: flatten 节点把某角色之上的每位经理写进一个字段。看父子表如何变成路径，以及行级安全为何需要它。
lang: zh
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: 展开层次结构
icon: network
permalink: "/zh/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: 什么时候需要 flatten
- at: 976
  label: 纸上的小层次结构
- at: 1017
  label: 同一层次结构的表格形式
- at: 1046
  label: flatten 添加了什么
- at: 1121
  label: 把路径连接到数据集
- at: 1169
  label: 经理如何看到团队的行
questions:
- q: flatten 转换做什么？
  a: 它读取节点与父节点的表，给每个节点两个新字段：其上所有节点的多值列表，以及同一路径的文本。
- q: 如何让经理看到下属所有人的记录？
  a: 展开角色层次结构，把角色连接到每条记录的负责人，写安全谓词检查用户的角色是否在该列表中。
- q: 除角色外还能展开哪些层次结构？
  a: 任何带父字段的结构，例如父客户、产品系列或销售区域。
snippets:
- title: 展开用户角色
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
在 Salesforce 中，每个角色只知道自己的直接上级。表中写着 Z 汇报给 V、V 汇报给 M，但没有哪一行说 Z 也在 M 之下。

flatten 顺着这个阶梯往上爬，把整条路径写在一行。对 Z，结果是 "V, M"。最顶层角色之上没有人。

当您把它连接到数据时就有用了：

1. 读取并展开用户角色。
2. 按角色把结果连接到用户。
3. 按负责人把用户连接到商机。

现在每个商机都带有其负责人之上的角色列表。M 可能名下没有任何交易，但团队的每一行上都有 M 的角色，所以安全规则可以让 M 看到它们。

有一个设置容易让人糊涂。默认情况下列表只有上级角色，不含角色本身。两者都需要时打开 **Include self ID**，或在安全规则中加上记录负责人。
