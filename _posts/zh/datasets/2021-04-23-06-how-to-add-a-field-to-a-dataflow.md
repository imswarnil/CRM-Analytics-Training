---
title: 给数据流生成的数据集添加缺失字段
nav: 添加忘掉的字段
description: 在数据集构建器中忘了某个字段？编辑数据流中的 digest 节点，把字段传给 register 节点，然后更新并重新运行。
lang: zh
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/zh/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: 创建时运行了什么
- at: 1369
  label: 添加忘掉的字段
- at: 1385
  label: 传递字段并重新运行
questions:
- q: 您在数据流的 digest 节点添加了字段，但数据集中没有。为什么？
  a: 要么改动没有传给后面的节点，要么数据流没有更新并重新运行。数据集只有在运行成功后才会改变。
- q: 您在共享数据流上用构建器创建数据集。运行的是什么？
  a: 整个数据流，不只是您的新节点。耗时可能比您预期长，所以测试时您可能更愿意用自己的数据流。
---
数据集构建器无法带您回到它的字段界面。要在之后添加字段，需要编辑它写入的数据流。

1. 打开数据流，找到读取该对象的 digest 节点，例如 Account。
2. 打开 **Select Fields**，勾选缺失的字段并保存。
3. 当它询问是否传递该字段时，同意。字段就会到达末尾的 register 节点。
4. 更新数据流。
5. 重新运行。数据集只有在这次运行后才会改变。

要找到您的节点，搜索您的 register 节点名称，然后往回找到它的 digest 节点。

请记住，在构建器中创建数据集会启动整个数据流。如果是共享的数据流，里面的一切都会运行。以后您可能想要一个自己的数据流用于开发和测试。
