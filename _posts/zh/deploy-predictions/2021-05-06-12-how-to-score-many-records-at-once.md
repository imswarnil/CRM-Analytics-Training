---
title: 在 Model Manager 中一次给多条记录打分
nav: 批量打分
description: 逐条保存记录对数千条行不通。在 Setup 找到预测字段，然后让 Model Manager 给所有未结记录打分。
lang: zh
section: deploy-predictions
number: 12
slug: how-to-score-many-records-at-once
icon: layers
permalink: "/zh/deploy-predictions/how-to-score-many-records-at-once/"
video: yS1hQtdjGr4
start: 2260.0
end: 2473.2
moments:
- at: 2260
  label: Object Manager 中的新字段
- at: 2294
  label: 清理旧预测字段
- at: 2357
  label: 在 Model Manager 中打开预测
- at: 2395
  label: 全部打分还是只未结
- at: 2419
  label: 用筛选器给一部分打分
- at: 2456
  label: 在报表中使用字段
questions:
- q: 什么时候需要重新给所有记录打分？
  a: 部署新的或重新训练的模型后。否则旧记录保留旧模型的分数，报表会混合两者。
- q: 能对已结束记录运行预测吗？为什么要这么做？
  a: 能，可以把它们纳入打分作业。把分数与已知结果比较能看模型表现，但记住模型可能用同样记录训练过。
---
分数是普通自定义字段。在 Setup 的 Object Manager 中、Daily Sales 的字段里能找到。视频提到每个对象最多三个这样的字段，所以删字段前先删掉不用的预测。当前限制请查 Salesforce Help。

记录保存时写入字段。对数千条现有记录需要打分作业：

1. 打开 Model Manager，选预测。
2. 点击给数据打分的选项。
3. 选哪些记录：全部、只未达终止状态的，或您筛选的一部分。
4. 启动作业。它在后台运行。

示例中只给数量低于 500 的销售打分。

作业完成后字段和其他字段一样用。放进报表，或带进数据集比较预测和真实数字。有 200 个未结交易的用户可以按它排序。
