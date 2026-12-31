---
title: 在配方中用 Discovery Predict 给行打分
nav: Discovery Predict
description: 给数据集每一行添加 Einstein Discovery 预测。选已部署的预测、映射字段并选择包含几个原因。
lang: zh
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/zh/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: 带预测的配方
- at: 41
  label: 映射字段
- at: 65
  label: 主要预测因子和改进建议
- at: 97
  label: 步骤简述
questions:
- q: 在配方中使用 Discovery Predict 之前需要什么？
  a: 一个已部署的预测，以及模型期望的每个字段对应的列。名称不同时，在映射步骤中连接它们。
- q: 预测已经在记录页面上了，为什么还要在配方里打分？
  a: 记录页面帮助处理单条记录。数据集中的分数让您能一起对所有记录排序、筛选和作图，例如风险最高的交易。
links:
- title: Salesforce Blogger：配方中的预测节点
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
如果您有 Einstein Discovery 的预测，配方可以把它应用到每一行，并把分数保存为普通字段。

1. 加载要打分的数据集。
2. 添加 Transform 节点，选 **Discovery Predict**。
3. 挑选已部署的预测。
4. 映射字段。示例模型需要五个，例如商品、月份和促销。即使名称相同也要逐对检查。
5. 选择添加几个主要预测因子（最多三个），以及是否添加改进建议。改进建议并非对所有模型类型有效。
6. 点 Apply，再添加输出节点。

新列是分数、主要原因及其影响，以及建议操作。

只有仪表板要显示原因时才添加。每个原因带来更多列。

分数的新旧取决于上一次运行。如果模型或数据改变了，在任何人使用数字前重新运行配方。
