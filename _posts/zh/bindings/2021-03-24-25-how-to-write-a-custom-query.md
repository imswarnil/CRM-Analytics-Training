---
title: 切换用的自定义查询
description: 构建自定义查询，让选项带字段、度量和排序名。编辑器从数据集读取，不用打 API 名。
lang: zh
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: 自定义查询的列
icon: list-checks
permalink: "/zh/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: 添加切换和图表
- at: 319
  label: 构建要控制的图表
- at: 370
  label: 创建自定义查询
- at: 441
  label: 分组列
- at: 495
  label: 度量列
- at: 535
  label: 排序列
- at: 608
  label: 把选择设为必填
questions:
- q: CRM Analytics 中什么是自定义查询？
  a: 行由您自己定义、不来自数据集的查询。通常供给切换或列表，其值通过绑定传给其他查询。以前叫静态步骤。
- q: 为什么自定义查询需要排序列？
  a: 排序用度量名称，如 sum_Amount。度量改变时旧名称不在查询里了，排序也得改。
snippets:
- title: 每个选项应带什么
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
高级编辑器省很多打字。本例有两个选项 "Opportunity view" 和 "Account view"，各改变图表的分组、度量和排序。

1. 添加切换和图表。先建图表：按商机名称的金额总和，从高到低排序。
2. 点切换并回到数据集列表。在底部选 **Create Custom Query**。
3. 在 display 列输入两个标签。
4. 添加维度类型列，命名 `group_by`，从数据集选字段。
5. 添加度量类型列：第一个选项金额求和，第二个行计数。
6. 添加文本列 `sort_by`，值为 `sum_Amount` 和 `count`。
7. 把查询设为单选、必填。

第 4 和第 5 步收益最大。编辑器从数据集取 API 名，不可能拼错。排序列是纯文本，那个要自己查。
