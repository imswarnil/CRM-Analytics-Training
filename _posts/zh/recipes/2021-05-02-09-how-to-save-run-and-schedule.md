---
title: 保存、运行并安排配方
nav: 运行和安排
description: 配方在有输出节点并运行之前什么都不创建。添加输出、用 Save and Run、在 Monitor 中跟踪并设置计划。
lang: zh
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/zh/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: 添加输出节点
- at: 1625
  label: Save and Run
- at: 1637
  label: 在 Monitor 中跟踪作业
- at: 1664
  label: 从配方菜单安排计划
questions:
- q: Save 和 Save and Run 有什么区别？
  a: Save 只保存步骤。Save and Run 还启动作业，该作业创建或替换数据集。
- q: 配方昨天改过，但仪表板看起来一样。您检查什么？
  a: 在 Monitor 中检查改动之后配方是否运行过、是否成功。保存了但没运行的配方会让旧数据集原样存在。
links:
- title: Trailhead：准备您的数据
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
到目前为止的步骤只是计划。预览显示的是样本，数据集还不存在。

1. 点击最后一个节点后的加号，选 **Output**。
2. 类型保持 **Dataset**，起清楚的名字。点 Apply。
3. 点击 **Save and Run**，给配方命名。只按 **Save** 保存工作但什么都不启动。
4. 在 Data Manager 中打开 **Monitor**，看作业是在运行、已完成还是失败。
5. 到配方列表，打开您配方旁的菜单，设置计划。

想想什么必须在它之前运行。如果配方读同步对象，让它在数据同步完成后启动。如果读某个数据集，让它在构建该数据集的作业之后启动。

也打开通知，让您比用户先知道失败。数据集保留上一次成功运行的数据，旧数字和新数字看起来一模一样。
