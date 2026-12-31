---
title: 移除预测中造成偏差的字段
description: 保留大多数字段，但移除结果已知后才填写的字段。逾期费字段会让模型看起来完美，实际毫无用处。
lang: zh
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: 字段与事后偏差
icon: scale
permalink: "/zh/prediction-builder/how-to-remove-hindsight-bias/"
video: xnCiaQRCIX8
start: 391.4
end: 488.5
moments:
- at: 391
  label: 一开始使用所有字段
- at: 414
  label: 何时移除字段
- at: 424
  label: 个人数据与不应有的偏差
- at: 441
  label: 逾期费示例
questions:
- q: 预测中的事后偏差（hindsight bias）是什么？
  a: 模型使用了结果已知后才填写的字段。它在旧记录上看起来很准，但在该字段仍为空的新记录上会失效。
- q: 如何发现泄露答案的字段？
  a: 质量好得不像真的，或某个字段影响远超其他。问问这个字段的值什么时候填入：结果之前还是之后。
- q: 只移除年龄这样的敏感字段就够了吗？
  a: 不够。其他字段可能替代它，例如邮政编码代表收入或出身。请同时检查相关字段，并查看每个群体的结果。
links:
- title: Trailhead：检测并防止模型中的偏差
  url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
一开始，对象上的所有字段都被选中。这是个好起点，因为您往往不知道哪个字段重要。只有在有理由时才移除字段。主要理由有两个。

**不公平或隐私信息。** 去掉个人数据以及可能不公平对待某类人群的字段。

**来自未来的信息。** 这一点很容易漏掉。发票对象有一个逾期费字段。只有付款逾期后才会加费用。所以在旧记录中，“有逾期费”永远等于“逾期了”。模型会立刻发现这点，看起来几乎完美。但新发票还从来没有逾期费，所以分数毫无价值。

对每个字段问一个问题：在我想做预测的那一刻，这个值已经存在了吗？如果没有，就去掉。

常见例子有：关闭原因、付款日期、取消备注，或某人最后填写的最终金额。
