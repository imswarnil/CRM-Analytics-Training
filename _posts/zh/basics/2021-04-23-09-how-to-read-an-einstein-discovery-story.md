---
title: "如何看懂 Einstein Discovery 故事"
description: "打开一个完成的故事，看看哪些因素最重要，试做假设预测，并用 R²、MAE 和 RMSE 检查模型质量。"
lang: zh
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: "看懂故事"
icon: book-open
permalink: /zh/basics/how-to-read-an-einstein-discovery-story/
video: "aPwndqsmaGk"
start: 1362
end: 1504
moments:
  - at: 1396
    label: "找出影响最大的因素"
  - at: 1442
    label: "试做假设预测"
  - at: 1457
    label: "检查模型质量"
questions:
  - q: "R² 能说明模型的什么情况？"
    a: "它表示模型能解释某个数字多少的变化，范围从 0 到 1。越高越好，但如果非常接近 1，可能说明有某个字段提前泄露了答案。"
  - q: "什么是数据泄露（data leakage）？"
    a: "指使用了只有在结果已知之后才会填写的字段，例如丢单原因。模型在测试中看起来很准，遇到新记录却会失效，所以要排除这类字段。"
links:
  - title: "Trailhead：创建模型"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
一个故事基于一个数据集和一个目标。示例中的目标是让每日销售数量尽可能高。

按这个顺序阅读：

1. 从影响最大的因素开始。这里城市的影响很大，月份也有影响。
2. 阅读建议的更新。
3. 试做假设预测。选择城市、月份和商品，看看模型预计的数量。
4. 检查质量。R² 表示模型能解释多少变化。MAE 和 RMSE 表示预测偏差有多大，单位与目标相同。交叉验证检查结果在数据的不同部分上是否依然成立。
5. 满意之后，部署模型。

这个界面是给模型构建者看的，不是给销售团队看的。最终用户只会看到完成的预测。另外，某个字段与结果关联很强，并不能证明是它导致了这个结果。
