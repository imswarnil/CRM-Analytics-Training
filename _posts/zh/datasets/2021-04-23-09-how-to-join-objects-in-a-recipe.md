---
title: 在配方中连接对象并保存数据集
nav: 连接并保存输出
description: 在配方中把 Opportunity 连接到 Account 和 User，纠正它建议的错误连接键，并添加生成数据集的输出节点。
lang: zh
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/zh/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: 把 Account 拖到 Opportunity 上
- at: 1922
  label: 选择连接类型
- at: 1951
  label: 检查键和前缀
- at: 2035
  label: 修正错误的 User 键
- at: 2090
  label: 添加输出节点
- at: 2155
  label: 保存并运行
- at: 2273
  label: 构建器与配方对比
questions:
- q: 配方运行无错误，但没有生成数据集。缺了什么？
  a: 输出节点。在输出节点把数据写到数据集或输出连接之前，各步骤只在配方内部准备数据。
- q: 哪些键把 Opportunity 连接到它的负责人？
  a: Opportunity 上的 OwnerId 和 User 上的 Id。请自己核对，因为即使预览有行，建议的键也可能是错的。
- q: 为什么连接后字段带有 Account 这样的前缀？
  a: 两个对象常有同名字段，如 Id 和 Name。前缀把它们区分开，并表明字段来自哪里。
---
以 Opportunity 为基础，因为一行应保持一个商机。

1. 在画布上把 Opportunity 和 Account 拖到一起，选择连接。Opportunity 必须在左侧。
2. 连接类型设为 **Lookup**。它添加客户字段而不增加行。
3. 检查键：左边 `AccountId`，右边 `Id`。应用。
4. 用同样方式把 User 加到结果中，左边用 `OwnerId`。
5. 添加 **Output** 节点，给数据集命名，选应用程序并应用。
6. 保存并运行配方。

每次都要读建议的键。视频中配方把商机自己的 ID 与用户 ID 匹配，这永远不可能对。没有任何东西阻止您保存；只是负责人列会空着。

右侧的字段会带前缀，避免重名。在预览中隐藏一列与从结果中删除它是两回事。

没有输出节点，所有这些工作都留在配方内部。
