---
title: 把 Einstein Predictions 卡片添加到记录页面
nav: 把卡片加到页面
description: 把 Einstein Predictions 组件放到 Lightning 记录页面，选对预测，先给小测试组看再给所有人。
lang: zh
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/zh/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: 最终用户会看到什么
- at: 1945
  label: 打开一条 Daily Sales 记录
- at: 1972
  label: 编辑页面
- at: 1997
  label: 找到组件
- at: 2010
  label: 选择预测
- at: 2025
  label: 分数立即出现
- at: 2078
  label: 先给部分用户看
questions:
- q: 您添加了 Einstein Predictions 组件但找不到预测。检查什么？
  a: 预测必须部署到与页面相同的对象。不带对象部署的预测不会出现在那里。还要检查它在 Model Manager 中已启用。
- q: 如何在全面推广前让十个用户测试预测？
  a: 在 Lightning 页面设置组件可见性，例如用自定义权限或简档。其他人看到不带卡片的页面。
links:
- title: Trailhead：预测并改善结果
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
预测已部署，但用户还看不到。管理员把它加到页面。

1. 打开任意 Daily Sales 记录。如果列表为空，把视图从最近查看改为所有记录。
2. 点击齿轮图标，选 **Edit Page**。
3. 把 **Einstein Predictions** 拖到页面上。
4. 在右侧属性中选预测。核对名称，因为几个可能长得像。
5. 保存，如果 Salesforce 要求就激活页面。

卡片立即显示分数，带原因和建议。它在页面打开时计算。这与存储字段不同，后者用另一种方式填写。

不确定模型是否就绪？用组件的可见性设置只给少数人看。这常叫 dark launch。您收集反馈、观察准确度，同时没人因为您还不信任的数字改变工作。
