---
title: Model Manager：监控已部署的预测
nav: 监控预测
description: Model Manager 列出每个已部署的 Einstein Discovery 预测、它的活动模型、已打分次数，以及有关数据的警告。
lang: zh
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: "/zh/model-manager/how-to-monitor-predictions/"
video: CMAFDfxLQLc
start: 3.7
end: 130.2
moments:
- at: 3
  label: 为什么预测需要盯着
- at: 27
  label: 预测及其下面的模型
- at: 52
  label: 有关数据的警告
- at: 66
  label: 准确度模板
questions:
- q: 模型和预测定义有什么区别？
  a: 模型是一次分析训练出的结果。预测定义是 Salesforce 调用的已部署容器，它可以包含多个模型，每个模型对应一类记录。
- q: 没人改过模型，为什么上线后它会变差？
  a: 业务在变化：出现了训练数据中没有的新产品、价格或客户类型。这叫漂移（drift），解决办法是用近期数据重新训练。
links:
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
- title: 实际环境中管理 Einstein Discovery 模型
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
部署预测并不是工作的终点。得有人检查它给出的答案是否仍然靠谱，Model Manager 就是做这件事的地方。打开 Analytics Studio，看左侧菜单靠近底部的位置。

列表显示每个已部署的预测及其包含的模型。有三项值得定期查看：

- **活动模型。** 一个预测可以使用一个模型，也可以使用多个。
- **预测总数。** 它计算的是打分次数，而不是记录数。一条记录打分三次就算三次。
- **警告。** 它们指出缺少的列，或模型在训练中从未见过的值。

很多问题可以在这里通过编辑设置解决，不必重新部署。

您还可以从模板创建一个准确度仪表板。一旦记录结束，它会把预测结果与实际结果进行比较。如果准确度低于您的要求，请回到数据和模型上找原因。
