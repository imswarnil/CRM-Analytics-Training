---
title: 第一个模型之后：刷新、R 代码和自带模型
nav: 刷新与导出
description: 数据集变化时会怎样、如何把模型代码拿到 R，以及数据科学家如何把自己的模型带进 Salesforce。
lang: zh
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/zh/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: 数据集变了
- at: 2115
  label: 用熟悉的数据练习
- at: 2141
  label: 是否模型更难
- at: 2157
  label: 复制 R 代码
- at: 2170
  label: 自带模型
questions:
- q: 能在 Salesforce 中使用 Python 训练的模型吗？
  a: 能。用受支持工具（如 TensorFlow 或 scikit-learn）构建的模型可在 Model Manager 中上传并部署。先检查支持的版本。
- q: 数据集每天有新行。模型会自己学吗？
  a: 不会仅因数据集变了就学。模型保持所学，直到您或 Model Manager 中的定时刷新重新训练。
links:
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
模型是训练当天数据的一幅画面。一周后打开，可能有消息告诉您数据集变了。刷新它，并像任何新版本一样比较指标。

对已部署的模型，还可以在 Model Manager 中设置自动刷新。

如果和数据科学家合作，有两个选项有用：

- **复制模型代码。** 视频中的界面提供 R 代码。同事可以在别处运行并核对结果。
- **使用他们的模型。** 2021 年这还是 beta。如今可以上传用 TensorFlow 或 scikit-learn 构建的模型，像自己的一样部署。

下一步最好是练习。拿自己工作中的数据集，把大部分时间花在解释某组为什么好或差的图表上。如果结果是是/否，多留时间，因为还要选阈值。
