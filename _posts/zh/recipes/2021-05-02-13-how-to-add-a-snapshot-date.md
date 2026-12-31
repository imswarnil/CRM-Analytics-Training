---
title: 规划数据快照并添加日期戳
nav: 快照日期
description: 在快照模板应用和自己的配方之间选择，然后给每行打上运行日期，以便区分各份副本。
lang: zh
section: recipes
number: 13
slug: how-to-add-a-snapshot-date
icon: camera
permalink: "/zh/recipes/how-to-add-a-snapshot-date/"
video: ZjndHJc6UHs
start: 11.8
end: 216.9
moments:
- at: 11
  label: 这里要构建什么
- at: 28
  label: 快照应用模板
- at: 76
  label: 加载每日数据集
- at: 126
  label: 按自己的计划运行
- at: 169
  label: 添加快照日期
questions:
- q: 什么时候应在配方中建快照而不用模板应用？
  a: 当您需要控制权时：连接、自己的筛选、额外字段，或自己的删除旧行规则。对几个字段的简单历史，模板更快。
- q: 源数据集每小时刷新。快照配方应多久运行一次？
  a: 按业务需要趋势点的频率，常常是每天或每周一次。它有自己的计划，不跟随源。
snippets:
- title: 快照日期（输出类型：date and time）
  lang: text
  code: 'now()

    '
---
数据集显示现在的状况。要看上个月的销售管道是什么样，必须随时间保存副本。

有两种方式。**模板应用：** 选 Create，再选 App，找快照模板。它会问复制哪个数据集或对象、哪些字段、保留多久，还会给您一个仪表板。先试这个。

**自己的配方：** 工作更多，但一切由您决定。

1. 创建读取您想跟踪数据集的配方。
2. 添加 Transform 节点，用自定义公式返回运行时间 `now()`。输出类型设为 date and time。
3. 字段命名为 "Snapshot Date"。现在每行都带着复制日期。

把这个配方与构建数据集的配方分开。源可能一天刷新十次，而您只保存一份副本。

开始前决定频率。错过的某一天没法回头保存。
