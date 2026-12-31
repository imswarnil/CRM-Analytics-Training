---
title: "数据集、配方、数据流和数据同步"
description: "数据同步负责复制数据，配方和数据流负责加工，数据集负责存储以便快速查询。了解为什么新项目应该从配方开始。"
lang: zh
section: crm-analytics-basics
number: 4
slug: datasets-recipes-dataflows
icon: database
permalink: /zh/crm-analytics-basics/datasets-recipes-dataflows/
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
---
