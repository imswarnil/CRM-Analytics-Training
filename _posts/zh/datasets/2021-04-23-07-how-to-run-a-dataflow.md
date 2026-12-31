---
title: 运行数据流并修复首次运行失败
nav: 运行并修复数据流
description: 在 Data Manager 中跟踪数据流作业，修复因同步对象仍为空而出现的首次运行错误，并按顺序安排作业。
lang: zh
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/zh/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: 查看作业
- at: 1474
  label: 修复首次运行错误
- at: 1589
  label: 找到新数据集
- at: 1671
  label: 哪个作业先运行
questions:
- q: 数据流因某个对象未同步而失败。您怎么办？
  a: 从 Data Manager 中的连接为该对象运行数据同步，等它完成，再启动数据流。
- q: 应按什么顺序安排作业？
  a: 先同步，然后是构建基础数据集的配方或数据流，最后是组合这些数据集的作业。
---
在构建器中创建数据集后，由一个数据流作业来构建它。在 Data Manager 的监控中查看该作业。

**首次运行失败？** 在新的练习组织中，默认数据流可能要求从未同步过的对象。到 Data Manager 中的连接，打开它的菜单，手动运行同步。（视频里把这个区域叫 Connect。）然后再启动数据流。

成功后回到 Analytics Studio，刷新页面或搜索名称，数据集就出现了。

刚接触产品时，数据集构建器是个很好的起点。它向您展示对象之间如何关联，而您先选哪个对象取决于数据集要讲什么。

安排这一切时按顺序考虑：同步，然后基础数据集，然后任何基于它们构建的东西。启动过早的作业用的是昨天的行。
