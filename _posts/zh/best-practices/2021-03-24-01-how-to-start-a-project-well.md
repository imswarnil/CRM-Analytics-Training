---
title: 如何做好项目启动
nav: 做好项目启动
description: CRM Analytics 项目要成功，需要高层支持、有人使用，并且在真实数据量下依然快速。从第一天就规划好这些。
lang: zh
section: best-practices
number: 1
slug: how-to-start-a-project-well
icon: rocket
permalink: "/zh/best-practices/how-to-start-a-project-well/"
video: U0hTmWpG_1g
start: 4.1
end: 103.6
moments:
- at: 4
  label: 使用率第一
- at: 28
  label: 从第一天就规划速度
- at: 67
  label: 利用社区
- at: 81
  label: 跟进每年三次发布
questions:
- q: 仪表板在沙盒里很快，在生产环境里很慢。团队漏掉了什么？
  a: 他们只用小样本测试。应尽早用生产数据量测试，并按这个行数规划筛选器、页面和数据集大小。
- q: 您怎么衡量 CRM Analytics 项目是否奏效？
  a: 看目标用户中每周有多少人打开仪表板，以及它要支持的那个决策现在是否靠它来做。
---
即使数字正确，如果没人用，项目照样失败。下面几点从第一周起就有帮助。

**发起人。** 找一位想要这个成果、并会在会议上追问它的高层。如果老板打开仪表板，团队也会打开。

**把使用当作目标。** “仪表板已交付”并不是终点。要确定谁应该用它、为哪个决策用、多久用一次。

**从一开始就考虑速度。** 沙盒里常常只有一小部分数据样本。一个在 10,000 行时感觉很快的设计，在 1000 万行时可能很慢，而且数据每个月都在增长。设计之前先问清实际行数。

**可以请教的人。** Trailblazer Community 很活跃，大多数问题以前都有人问过。

**版本发布。** Salesforce 每年发布三次。每次都要读发行说明中的 Analytics 部分，因为新功能可能取代您手工做的东西。

尽早决定在哪里构建：是在生产环境中用单独的应用程序，还是在沙盒中构建再部署。
