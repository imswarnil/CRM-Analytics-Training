---
title: 读 Einstein Discovery 模型的第一个界面
nav: 第一个结果界面
description: 第一批结果的含义：行数、平均值、各列的相关性，以及带提示的城市图表，提示您可能错过的销售。
lang: zh
section: stories
number: 6
slug: how-to-read-the-first-screen
icon: book-open
permalink: "/zh/stories/how-to-read-the-first-screen/"
video: bUjPTIyI0cA
start: 8.9
end: 343.0
moments:
- at: 8
  label: 目标、行数和平均值
- at: 41
  label: 相关性数字说什么
- at: 117
  label: 每次运行都是一个版本
- at: 143
  label: 城市按行数排序
- at: 195
  label: 高于、低于还是接近平均
- at: 256
  label: "“Worsened by”：值得追的线索"
questions:
- q: 某列与结果相关性高。您能得出什么结论？
  a: 知道该列有助于估计结果。并不表示该列导致结果。
- q: 好结果旁的 "may have been worsened by" 是什么意思？
  a: 该组已经表现好，但某个因素拉低了平均值。如果该因素可改，这组也许能更好。
links:
- title: Trailhead：评估模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
页面顶部重复基本信息：目标、行数和每日平均数量。先核对。行数错意味着数据集错。

下面是输入列及其相关性列表。像猜谜游戏那样读。如果有人只告诉您城市，您能相当准确地猜销量。月份有一点帮助。商品和折扣几乎没帮助。

第一个图表显示最强的列：城市。条形按行数排序，不按高度。彩色条明显不同于总体平均。灰色条（如纽约）接近平均。

图表旁的文字比条形更有用。旧金山比平均多卖约 464，但文字说没有折扣的行把它拉低了。波士顿有类似关于 mail-in 的备注。

所以最好的城市还能卖更多。这对团队常常是新消息。
