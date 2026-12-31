---
title: 为什么训练数据应有自己的计划
nav: 单独的训练数据
description: 训练数据变化慢，所以不要随每日作业重建。用单独的数据流创建，并检查行数、平均值和均衡性。
lang: zh
section: deploy-predictions
number: 4
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: "/zh/deploy-predictions/why-training-data-needs-its-own-schedule/"
video: yS1hQtdjGr4
start: 580.2
end: 931.5
moments:
- at: 580
  label: 为这项工作创建应用程序
- at: 607
  label: 读取 Daily Sales 对象
- at: 632
  label: 单独作业，每月一次
- at: 711
  label: 真实项目中的多个对象
- at: 777
  label: 检查行数和平均值
- at: 839
  label: 好城市，弱 mail-in
- at: 878
  label: 当是与否不均衡时
questions:
- q: 为什么训练数据作业与每日作业分开？
  a: 它读大量几乎不变的历史，每天运行浪费时间和容量。单独作业可每月运行，也不会拖延仪表板。
- q: 如何快速检查流失数据集是否均衡？
  a: 在透镜中按流失字段分组计数。如果 95% 在一组，就要为此规划，也不要只用准确率评判模型。
---
您的仪表板每天需要新数据。模型不需要。如果用一百万条旧记录训练，多一天几乎什么都不变。

所以训练用数据集有自己的数据流和计划。本例每月一次足够。数据流很小：读取 Daily Sales 对象、选字段、在应用中注册数据集。真实的会连接多个对象，如商机、客户和产品。新项目也可以在配方中做。

然后打开数据集检查：

- **行数：** 约 30,000。
- **平均数量：** 335。
- **差异：** 波士顿和旧金山卖得多。优惠券卖得好但少见。mail-in 常见却卖得少。

对是/否结果，还要数两种答案。95,000 个客户留下、5,000 个离开时数据不均衡。模型看到您最关心群体的样本很少。透镜几秒就能显示。
