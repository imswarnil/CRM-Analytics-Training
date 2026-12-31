---
title: 把邮政编码作为地图维度导入
nav: 邮政编码设为维度
description: 为自定义地图上传 CSV，并把邮政编码从度量改为维度。不做这个改动，就无法按邮政编码对地图分组。
lang: zh
section: custom-maps
number: 2
slug: how-to-load-zip-codes
icon: hash
permalink: "/zh/custom-maps/how-to-load-zip-codes/"
video: vE_KkxSHG7I
start: 135.4
end: 262.4
moments:
- at: 135
  label: 您需要的文件
- at: 152
  label: 从 CSV 文件创建数据集
- at: 207
  label: 邮政编码被当作度量
- at: 219
  label: 改为维度
- at: 244
  label: 在监控中跟踪上传
questions:
- q: 为什么邮政编码应该是维度而不是度量？
  a: 您按邮政编码分组，从不把邮政编码相加。作为文本，它还能保留开头的零，而数字会丢掉这个零。
- q: 上传 CSV 后，想用来分组的字段不在分组列表里。为什么？
  a: 它很可能只含数字，所以被读成了度量。请在上传时把它的字段类型改为维度，再重新加载文件。
---
地图需要两样东西：形状和数据。这一部分准备数据。

1. 在 Analytics Studio 中选择 **Create**，然后 **Dataset**，再选 **CSV File**。
2. 选择文件，这里是一份带工资等数字的洛杉矶邮政编码列表，然后进入下一步。
3. 给数据集命名。
4. 在字段预览中点击邮政编码列。它只包含数字，所以被读成了度量。
5. 把它的 **Field Type** 改为 **Dimension**。
6. 上传文件，并在 Data Manager 的监控中跟踪作业。

第 5 步是大家最容易漏掉的。度量是可以相加的东西。两个邮政编码之和毫无意义，而且度量不能用作把数据行对应到地图形状上的分组。

门店编号、客户编号和电话号码也适用同样的规则。如果您永远不会拿它做计算，就把它设为维度。
