---
title: 在配方中把 CSV 数据连接到 Salesforce 数据
nav: 把 CSV 数据加入数据集
description: 在新配方中把上传的 CSV 与商机数据集组合起来，保持每个商机一行，并把结果写入新数据集。
lang: zh
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/zh/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: 两个数据集，一个目标
- at: 2368
  label: 新建配方还是复用
- at: 2413
  label: 选择两个数据集
- at: 2501
  label: 把 Salesforce 放在左边
- at: 2529
  label: 添加输出
questions:
- q: 如何把外部文件与 Salesforce 数据结合？
  a: 上传或连接该文件，然后在配方中按共享键把它连接到 Salesforce 数据，Salesforce 数据放左边。ID 比名称更安全。
- q: 连接 CSV 后，有些行没有外部金额。您检查什么？
  a: 查找不完全匹配的键：多余空格、大小写不同、改过的名称，或 15 位与 18 位字符的 ID。连接前在配方中清理键。
---
您有来自 Salesforce 的商机和来自 CSV 文件的发票金额。一个简短的配方把它们合在一起。

1. 新建配方，选两个数据集作为输入。
2. 把商机数据集放左边，这样每个商机恰好保留一次。
3. 在双方共有的字段上用查找连接 CSV 数据。
4. 应用，添加输出节点，给新数据集起清楚的名字。
5. 保存并运行。

结果在一行中同时包含 Salesforce 金额和外部金额，便于比较。

不一定总需要新配方。现有配方可以把 CSV 当作又一个输入，配方越少，要安排和修复的东西越少。

两个习惯能省麻烦。给数据集起能区分开的名字；几个标签几乎相同会让人容易选错。检查键：名称会变、会重复，所以如果另一个系统能存 Salesforce ID，请让它存。
