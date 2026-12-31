---
title: 替换 null 值并把比较表画成图表
description: 用 coalesce 包住比较表公式，显示 0 而不是短横线，然后在仪表板上把表格变成带两个坐标轴的组合图。
lang: zh
section: compare-tables
number: 3
slug: how-to-replace-nulls
nav: 处理空值，添加图表
icon: chart-column-big
permalink: "/zh/compare-tables/how-to-replace-nulls/"
video: N9PnO2TVC1o
start: 311.1
end: 497.9
moments:
- at: 311
  label: 查看列背后的公式
- at: 337
  label: 把短横线换成零
- at: 387
  label: 把表格变成组合图
- at: 423
  label: 放到仪表板上
- at: 452
  label: 颜色、图例和双轴
questions:
- q: SAQL 中的 coalesce 做什么？
  a: 它返回列表中第一个非 null 的值。例如，当某组没有金额时，coalesce(sum(Amount), 0) 得到 0。
- q: 什么时候用零替换 null 是错的？
  a: 当 null 表示未知或不可能时。第一个月显示 0% 变化看起来像是没有变化，但其实只是没有可比较的对象。
snippets:
- title: 把 null 换成零的比较表公式
  lang: text
  code: 'coalesce((A - B) / B, 0)

    '
---
选择现成函数时，比较表会帮您写一个公式。再次打开该列，就能阅读和修改它。

第一个月显示短横线，表示 null。要显示零，把整个公式放进 `coalesce( ... , 0)`。它返回第一个非 null 的值。可以用同样的方式加上 `round`。如果公式报错，检查括号。

您并不只能用表格。回到图表，选择**组合图**，金额用柱形，变化用折线。

1. 按 **Done** 保存查询。
2. 把查询拖到画布上。它会自动变成组合图。
3. 设置背景，把图例移到顶部，并隐藏它的标题。
4. 在图表设置中，试试 **dual axis** 选项。

这里两个坐标轴很重要。几百万的金额和一个很小的百分比无法共用一个刻度，否则折线会平躺在底部。
