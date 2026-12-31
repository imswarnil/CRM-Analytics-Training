---
title: "数据集、配方、数据流和数据同步"
description: "数据同步负责复制数据，配方和数据流负责加工，数据集负责存储以便快速查询。了解为什么新项目应该从配方开始。"
lang: zh
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: "数据集与配方"
icon: database
permalink: /zh/basics/datasets-recipes-and-dataflows-explained/
video: "aPwndqsmaGk"
start: 662
end: 791
moments:
  - at: 679
    label: "数据同步导入数据"
  - at: 714
    label: "数据流和配方加工数据"
  - at: 761
    label: "数据集存储数据"
questions:
  - q: "数据流和配方有什么区别？"
    a: "两者都用来准备数据并创建数据集。数据流是较旧的工具。配方是可视化的，每一步都能预览数据，所以新项目请使用配方。"
  - q: "什么是数据同步？为什么要用它？"
    a: "数据同步会在配方运行之前，把 Salesforce 对象和外部数据复制到 CRM Analytics。多个配方可以共用同一份副本，增量同步则只导入有变化的数据。"
links:
  - title: "Trailhead：CRM Analytics 数据集成"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
产品分为三层：数据、设计和智能。这一课讲数据层，按照数据流动的顺序介绍。

1. **数据同步**把对象和外部表复制到暂存区。对于 Salesforce 对象，您可以添加筛选条件，也可以使用增量同步，只加载有变化的部分。
2. **数据流和配方**连接已同步的表，计算新字段，并写出结果。
3. **数据集**保存这个结果，其格式专为在大量数据行上快速查询而设计。您做的每个图表都从某个数据集读取数据。
4. **监控页面**显示每个作业是成功还是失败。

数据流出现得更早，它的编辑器对新手来说比较难。配方用可视化画布完成类似的工作，Salesforce 也已把重点转向配方。先学配方，同时学会看懂数据流，因为较老的组织仍在使用。

有一点常让人混淆：已同步的数据不是数据集。必须先用配方或数据流把它变成数据集，才能在上面制作图表。
