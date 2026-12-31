---
title: Einstein Discovery 限制与部署后该做什么
nav: 限制和下一步
description: 规划前了解行和列限制，在 Salesforce Help 中查当前数值，部署后监控每个模型。
lang: zh
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/zh/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: 部署与版本历史
- at: 1265
  label: 用熟悉的数据练习
- at: 1278
  label: 免费组织中的限制
- at: 1296
  label: 去哪里找限制
- at: 1327
  label: 预测的限制
- at: 1352
  label: 监控您部署的内容
questions:
- q: Einstein Discovery 模型需要多少行和列？
  a: 至少 400 条结果已知的行和 3 列：结果加两个输入。最多 2000 万行。
- q: 当数千用户会看到某个预测时，哪些限制重要？
  a: 组织在某期间能运行的预测次数。计算被打分的记录、变化频率和任何批量打分，再与您的许可证比较。
links:
- title: Salesforce Help：Einstein Discovery 容量和要求
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: Trailhead：部署模型
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
满意模型后，可以从同一界面部署。版本历史保留旧的运行，可以回退。

规划真实项目前，查限制。在 Salesforce Help 搜索 "Einstein Discovery Capacities and Requirements"。构建模型的主要限制：

- 至少 400 条结果已知的行
- 最多 2000 万行
- 至少 3 列：结果加另外两列

免费练习组织的额度比付费组织少。视频中的数字是凭记忆且来自 2021 年，请查看当前页面。

能运行的预测次数也有限制。向全公司承诺分数之前，把记录数乘以变化频率。

部署后，不时打开 Model Manager。查看警报和下降的准确度。

练习时，加载一个关于您很了解的事情的文件，工作或爱好都行。您会比用别人的数据快得多地发现奇怪的洞察。
