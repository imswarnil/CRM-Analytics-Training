---
title: 设置故事：目标、日期和类别
nav: 故事设置
description: 创建故事前选最大化什么、选对日期分组、排除一段时期，并决定稀有类别怎么处理。
lang: zh
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/zh/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: 零售销售示例
- at: 173
  label: 创建故事并设目标
- at: 219
  label: 选日期分组方式
- at: 274
  label: 排除一年的一部分
- at: 301
  label: 稀有值和 Other 组
- at: 338
  label: 条形顺序
questions:
- q: 什么时候用“年中的月份”而不是“月”？
  a: 当您有多年数据并想测试季节性时。年中的月份把所有十一月放在一起，而月把 2017 年十一月和 2018 年十一月分开。
- q: 故事中一个文本列能有多少不同值？
  a: 每列上限 100 个类别。把稀有值归入 Other 或用更高层级以保持低于它。
links:
- title: Trailhead：创建模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
示例是按城市、产品、促销和折扣的一年每日销售。目标是最大化每日数量。

1. 在 Analytics Studio 中打开数据集菜单，创建故事。
2. 选列和方向，这里是最大化。
3. 起清楚的名字。您会做几个版本，“Story 3”以后什么也说不明。

然后看列。

**日期**默认按月分组。按日有 365 个值，超过 100 的限制。按年在此只给一个条。有多年数据时试试年中的月份或星期几来测季节性。

还可以设开始和结束日期。省得为排除十二月另做数据集。

**文本列**列出值和行数。取消勾选不要的，然后选怎么处理：归到 Other，或删掉这些行。这是不同选择。删行会改变故事中每个平均值。

如今按钮写着 Create Model，但选项类似。
