---
title: 用数据流 schema 显示隐藏字段
description: flatten 节点生成的 Roles 和 RolePath 默认隐藏。在数据流 JSON 中添加 schema 部分显示它们，并先备份文件。
lang: zh
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema 与 JSON 备份
icon: braces
permalink: "/zh/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: 销售应用中的 flatten
- at: 1238
  label: 为什么 Roles 和 RolePath 被隐藏
- at: 1276
  label: schema 部分做什么
- at: 1303
  label: 预览 JSON
- at: 1325
  label: 先下载备份
questions:
- q: 您展开了角色层次结构，但在透镜里找不到 Roles 字段。为什么？
  a: flatten 把两个输出字段创建为系统字段，界面会隐藏它们。在 schema 部分把它们的 isSystemField 设为 false，然后重新运行数据流。
- q: 修改生产环境的数据流之前要做什么？
  a: 下载它的 JSON 文件。如果改动弄坏了什么，上传该文件就回到可用版本。
snippets:
- title: 让 flatten 字段可见
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
销售模板应用里有可用的 flatten 节点，打开它的数据流找 "Flatten"。

运行后您可能以为失败了，因为 Roles 和 RolePath 没出现在透镜中。它们在。flatten 把它们标为系统字段，界面隐藏系统字段。安全规则仍可使用它们。

要显示它们，给节点添加 `schema` 部分。schema 改变字段的描述方式，例如标签或是否隐藏。它不改变数据。这和上传 CSV 时可以一起上传的元数据文件是同一个思路。

这部分在 JSON 中，而不在普通节点窗口。顶部按钮可以预览、下载和上传 JSON。

每次改动前都下载，哪怕很小。只要几秒钟，是生产数据流停止工作时最快的退路。
