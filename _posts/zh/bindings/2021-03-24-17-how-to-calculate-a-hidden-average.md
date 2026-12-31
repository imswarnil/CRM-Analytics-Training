---
title: 动态参考线：计算目标的隐藏查询
description: 用实时平均值替换固定的 500 万目标。创建不在任何组件上的查询，记下 ID 和字段名，在 JSON 中找到目标。
lang: zh
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: 目标的隐藏查询
icon: target
permalink: "/zh/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: 跟随选择的目标
- at: 1181
  label: 用哪个仪表板
- at: 1232
  label: 创建平均值查询
- at: 1271
  label: 查度量名称
- at: 1300
  label: 为什么是结果绑定
- at: 1312
  label: 在 JSON 中找参考线
questions:
- q: 查询不在任何组件上。其他组件还能用它吗？
  a: 能。它随仪表板运行，结果绑定可以用它的行。
- q: 如何找到绑定用的度量确切名称？
  a: 打开查询的 SAQL 视图看 as 后的别名。Amount 的平均通常是 avg_Amount。
snippets:
- title: 目标背后的查询
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: 设置参考线和标签
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
固定值的参考线对每个行业说同一件事。更好的线显示当前选中内容的平均。

您需要一个计算它的查询：

1. 在与图表相同的数据集上创建查询。分面联动就让它与选择保持同步。
2. 选金额平均，无分组。它返回一行。
3. 打开它的 SAQL 视图，记下度量名称，如 `avg_Amount`。
4. 不把查询放到页面上。

没人能点不在页面上的查询，所以绑定必须用 `.result`。

然后在 JSON 中搜参考线的文本。如果在图表组件中加的线，它在组件下出现一次。如果在构建查询时加的，查询里也有。组件下那个是用户看到的。

如今也能不写代码创建动态参考线。
