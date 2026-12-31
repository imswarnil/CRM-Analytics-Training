---
title: "如何看懂 Einstein Discovery 故事"
description: "打开一个完成的故事，看看哪些因素最重要，试做假设预测，并用 R²、MAE 和 RMSE 检查模型质量。"
lang: zh
section: crm-analytics-basics
number: 9
slug: einstein-discovery-story
icon: book-open
permalink: /zh/crm-analytics-basics/einstein-discovery-story/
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
---
