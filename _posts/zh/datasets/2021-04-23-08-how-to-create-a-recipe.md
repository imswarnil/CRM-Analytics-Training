---
title: 从 Salesforce 对象创建配方
nav: 开始配方
description: 开始一个配方，选 Opportunity、Account 和 User 作为输入，只挑需要的字段，让最终数据集保持易用。
lang: zh
section: datasets
number: 8
slug: how-to-create-a-recipe
icon: chef-hat
permalink: "/zh/datasets/how-to-create-a-recipe/"
video: "-0mp2mUjyVI"
start: 1697.9
end: 1884.1
moments:
- at: 1697
  label: 同一数据集的另一种做法
- at: 1740
  label: 打开新配方
- at: 1785
  label: 同步对象和数据集
- at: 1826
  label: 选择字段
- at: 1855
  label: 输入还没有连接
questions:
- q: 配方可以用什么作为输入？
  a: 同步的 Salesforce 对象、其他连接的同步表，以及已经存在的数据集，包括 CSV 上传的。一个配方可以混用它们。
- q: 为什么不把所有字段都带进配方？
  a: 过宽的数据集更难探索、处理更慢，还可能含有不该让人看到的字段。有人需要时再添加即可。
links:
- title: Trailhead：数据准备与配方
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
现在用配方构建同一个商机数据集。

1. 在 Data Manager 中打开配方列表，新建配方。在 Analytics Studio 中选择用现有数据构建数据集，也会到同一个地方。
2. 添加输入数据。列表混合了同步对象和数据集，勾选前看清每项的类型或来源。
3. 选 Opportunity、Account 和 User。
4. 为每个对象选字段，然后继续。

可以一键取所有字段，这是数据集构建器没有的。快速测试没问题。真正的工作请挑选。一个有 300 个字段的对象会生成没人愿意滚动浏览的数据集。

这一步之后，画布上有三个独立节点。没有东西连接它们。在配方中连接是您的工作，这也给您更多控制。

如果某个对象不在列表里，说明它还没同步。先把它添加到连接中。
