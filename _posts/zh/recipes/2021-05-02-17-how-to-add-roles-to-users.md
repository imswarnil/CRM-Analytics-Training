---
title: 把展开的角色添加到用户用于行级安全
nav: 带角色的用户
description: 把展开的角色连接到 User 对象一次并保存。凡是记录有负责人且需要行级安全的地方都复用该数据集。
lang: zh
section: recipes
number: 17
slug: how-to-add-roles-to-users
icon: user-check
permalink: "/zh/recipes/how-to-add-roles-to-users/"
video: r3jIhCy0wcw
start: 280.7
end: 446.7
moments:
- at: 280
  label: 带入 User 对象
- at: 305
  label: 一个用户一个角色
- at: 333
  label: 用角色 ID 匹配角色 ID
- at: 358
  label: 检查结果
- at: 383
  label: 为所有数据集构建一次
questions:
- q: 哪些字段把用户连接到展开的角色？
  a: User 上的 UserRoleId 和 User Role 上的 Id。每个用户最多一个角色，所以查找得到一行或没有。
- q: 添加展开的角色后，一些用户列表为空。是故障吗？
  a: 通常不是。他们可能没有角色，或角色在顶层、之上没有人。决定谁应看到他们拥有的记录。
---
角色列表要到达记录，路径经由负责人。

1. 在带展开角色的配方中，添加 **User** 对象作为输入。
2. 以用户为左侧连接。把用户的角色 ID 与角色的 ID 匹配。
3. 用普通查找。一个用户只有一个角色，所以不需要多值选项。
4. 给新字段加前缀如 "Roles"。
5. 结果写到名为 "Users with Roles" 的数据集。

从现在起，任何记录的负责人都在这个数据集中查找，而不是在普通 User 对象中。商机、个案和任务都以同样方式得到角色列表。

在构建其他数据集之前先做。以后再加意味着编辑每个配方。

把它安排在读取它的配方之前。有人换角色后，两者都运行完访问权限才跟上。

连接只添加字段。限制行的是最终数据集上的安全谓词。
