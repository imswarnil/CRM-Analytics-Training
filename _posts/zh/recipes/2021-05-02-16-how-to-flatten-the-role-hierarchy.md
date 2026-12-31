---
title: 在配方中展开角色层次结构
nav: 展开角色
description: 对 UserRole 使用 Flatten 转换，列出某角色之上的所有角色。了解两个新列保存什么，以及包含记录本身会改变什么。
lang: zh
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/zh/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: 从父级到完整路径
- at: 88
  label: 加载 User Role 对象
- at: 127
  label: 选择 Flatten
- at: 153
  label: 是否包含记录 ID
- at: 178
  label: 给两个新列命名
- at: 240
  label: 预览显示什么
questions:
- q: flatten 给出两列。区别是什么？
  a: Hierarchy Nodes 是多值字段，每个祖先一个 ID，安全谓词用它。Hierarchy Path 是带斜杠的纯文本，供人阅读。
- q: 在展开的角色层次结构中包含记录 ID 会有什么变化？
  a: 每个角色就成为自身列表的一部分。基于该列表的谓词会让同一角色的人看到彼此的记录。
links:
- title: Salesforce Blogger：用配方展开客户层次结构
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
角色 C 汇报给 B，B 汇报给 A。Salesforce 只保存直接父级。安全需要完整链条，让 A 和 B 都能看到 C 拥有的内容。

1. 创建配方，加载 **User Role** 对象。需要三个字段：ID、名称和父角色 ID。如果不在列表中，先添加到数据同步。
2. 添加 Transform 节点，选角色 **ID** 列。
3. 点击 **Flatten**，选父角色 ID 作为父列。
4. 决定角色自身 ID 是否在列表中。
5. 给两个新列命名，点 Apply。

一列是多值列表。另一列是同一链条的文本，带斜杠。预览可能只显示列表中一个 ID。读路径来核对。

一列 ID 会让用户困惑，所以标记为系统字段以隐藏。

同样的步骤适用于父客户或任何指向自身父级的对象。
