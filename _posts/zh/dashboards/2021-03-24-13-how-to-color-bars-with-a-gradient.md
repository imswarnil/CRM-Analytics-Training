---
title: 用条件格式给条形图设置渐变颜色
nav: 条形渐变色
description: 制作按行业金额的图表，让它适配深色仪表板，去掉图例，并用渐变给条形从浅到深上色。
lang: zh
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/zh/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: 按行业的金额
- at: 592
  label: 添加图表及其查询
- at: 626
  label: 深色主题，不要图例
- at: 646
  label: 用渐变给条形上色
questions:
- q: 什么时候用渐变、什么时候用区间？
  a: 渐变显示数值多少而不做评判。区间用于固定界限，例如低于目标和达到目标。
- q: 如何不先创建查询就添加图表？
  a: 把图表组件拖到画布上，点击它中间的图表按钮。在那里构建查询，它会与该组件相连。
---
渐变按数值给每个条形上色。金额越高颜色越深。不需要设任何界限。

1. 把图表组件拖到画布上，点击它中间的图表按钮。
2. 按行业分组，取金额总和。给条形排序，然后选 Done。
3. 给组件起个标题，例如“Amount by Industry”。
4. 选择深色主题和深色背景，让图表适合深色仪表板。
5. 隐藏图例。标题已经说明条形显示什么。
6. 打开 **Conditional Formatting**，应用到金额总和上，选渐变，不选区间。
7. 保存并在预览中检查。

渐变只表示多或少，不表示好或坏。如果有目标，请使用带标签的区间。
