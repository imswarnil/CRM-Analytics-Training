---
title: 把模型部署到 Salesforce 对象并映射字段
nav: 对象和字段映射
description: 开始部署、选对象，把每个模型列连接到字段。如果某值不在对象上，从另一个数据集读取。
lang: zh
section: deploy-predictions
number: 8
slug: how-to-map-fields-to-an-object
icon: cable
permalink: "/zh/deploy-predictions/how-to-map-fields-to-an-object/"
video: yS1hQtdjGr4
start: 1544.3
end: 1702.3
moments:
- at: 1544
  label: 给新预测命名
- at: 1595
  label: 把列匹配到字段
- at: 1621
  label: 对象没有的值
- at: 1659
  label: 打分时缺什么
- at: 1672
  label: 从第二个数据集读取
- at: 1696
  label: 销售和服务的例子
questions:
- q: 模型使用未结个案数，但商机没有这个字段。如何仍能打分？
  a: 保留一个每客户个案数的小数据集，在字段映射时用共享键连接。另一办法是把数字存到对象的字段上。
- q: 为什么字段映射有时自己填好了？
  a: 模型列名与对象字段名匹配。仍要逐对检查，因为相似名称可能是不同数据。
links:
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
点击 **Deploy Model**，按向导走。

1. **给预测命名。** 以后要从列表中挑它，所以名称要清楚。
2. **选对象。** 这里是 Daily Sales。也有不带对象的选项，用于数据集和 API。
3. **映射字段。** 模型每一列都需要对象上的字段。名称匹配时向导替您做。

第 3 步可能有意外。假设您用取自天气文件的每日温度训练过。Daily Sales 对象没有温度。给新记录打分时模型该列什么都拿不到，结果变差。

解决办法是带缺失值的第二个数据集。告诉向导哪个字段连接两者（例如共享 ID），它从那里读温度。经常刷新该数据集。

典型情形是商机的活动数，或客户的支持个案数。
