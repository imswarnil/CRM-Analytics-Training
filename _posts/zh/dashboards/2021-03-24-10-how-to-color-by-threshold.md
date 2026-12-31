---
title: 条件格式：红、黄、绿
nav: 红、黄、绿
description: 在仪表盘图上设置条件格式：选度量、分成三个区间、挑颜色，并命名为低、中、高。
lang: zh
section: dashboards
number: 10
slug: how-to-color-by-threshold
icon: traffic-cone
permalink: "/zh/dashboards/how-to-color-by-threshold/"
video: 947dd51bXE4
start: 1.1
end: 100.2
moments:
- at: 1
  label: 为什么给数字加颜色
- at: 15
  label: 选两个界限
- at: 40
  label: 第一个区间：低于 2600 万
- at: 54
  label: 第二个区间用黄色
- at: 78
  label: 第三个区间用绿色
questions:
- q: 设置颜色界限之前需要知道什么？
  a: 业务上什么叫好、什么叫坏，由谁决定。没有约定界限的颜色只会引起争论，帮不了任何人行动。
- q: 红黄绿足以表示状态吗？
  a: 不是对所有人都够，因为有些人分不清红绿。请给每个区间也加上低、中、高这样的标签。
---
仪表盘图显示 4000 万。这好吗？条件格式用颜色回答。

1. 选中组件，在属性中打开 **Conditional Formatting**。
2. 选度量，这里是金额总和，使用区间（bin）。区间是一段带自己颜色的数值范围。
3. 第一个区间设为 2600 万以下，红色，标签 "Low"。
4. 添加第二个区间到 6500 万，黄色，标签 "Medium"。
5. 最后一个区间包含其上的所有值。设为绿色，标签 "High"。
6. 保存。

加标签值得多花一分钟。它帮助看不出红绿差别的人，也向新用户解释颜色。

视频中的界限是练习用的。真实项目中请向指标负责人要。

还要记住界限不会随筛选器变化。如果 6500 万对整个公司算好，某个地区会全年都是红的。
