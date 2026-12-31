---
title: Einstein Accuracy Analytics 应用：预测值与实际值对比
nav: 准确度应用
description: 从 Model Manager 创建准确度应用，比较预测结果和实际结果。了解事先要准备什么，以及团队为什么会忘记这一步。
lang: zh
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: "/zh/model-manager/how-to-measure-accuracy/"
video: CMAFDfxLQLc
start: 298.4
end: 450.2
moments:
- at: 298
  label: Analyze Accuracy 何时出现
- at: 313
  label: 应用构建一个仪表板
- at: 341
  label: 找到帮助页面
- at: 392
  label: 规划上线之后的工作
questions:
- q: 创建准确度应用之前，必须具备什么？
  a: 一个活动模型、已打分的记录、映射到 Salesforce 对象的模型字段，以及创建应用的权限。还需要终止状态，否则没有东西可比较。
- q: 您怎么判断模型需要重新训练？
  a: 上线前先商定最低准确度，并观察趋势。某一周差可能只是偶然，但持续下降，或出现很多模型从未见过的值，就该重新训练了。
links:
- title: 实际环境中管理 Einstein Discovery 模型
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** 从模板构建一个分析应用。它的仪表板针对已达到终止状态的记录，比较预测字段和实际字段。

如果看不到这个选项，请检查以下几点：

1. 该预测有活动模型。
2. 至少有一条记录已打分。
3. 模型的字段已映射到 Salesforce 对象。
4. 您有创建应用的权限。

操作说明藏在 Salesforce Help 的深处。请在那里搜索“Accuracy Analytics App”，不要沿着菜单点下去，因为视频录制之后菜单已经变了。

项目计划常常漏掉这一部分。团队把时间花在上线前的模型质量上，之后就没人再查看分数了。在计划里安排每月检查，并指定负责人。分析管理员就能做，因为打分数据和仪表板本来就在同一个平台上。
