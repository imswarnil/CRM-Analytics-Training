---
title: 用日常语言提问
nav: 日常语言提问
description: 输入像 "amount by industry" 这样的问题就能得到图表。了解要打开哪个设置，以及怎样措辞才有效。
lang: zh
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/zh/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: 为什么输入式提问重要
- at: 919
  label: 背后的设置
- at: 945
  label: 把度量放在前面
- at: 970
  label: 颜色会沿用
questions:
- q: 透镜中没有输入问题的框。您检查什么？
  a: 检查 Setup 中 Analytics 设置下是否打开了 Enable Conversational Exploration。
- q: 怎样准备数据集，让输入式提问效果好？
  a: 给字段起人们交谈中使用的名字，例如 Account Name 或 Industry，并隐藏没人需要的字段。这样建议更容易理解。
links:
- title: Trailhead：用对话式查询创建仪表板
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
您可以输入一个问题，让透镜生成图表。Salesforce 称之为 conversational exploration（对话式探索）。它帮助那些不知道哪个按钮用来分组数据的人。

管理员在 Setup 的 Analytics 设置中开启一次即可。

然后打开一个数据集输入。先写度量，再说明怎么拆分：

- `amount by industry`
- 同一个问题，再加上客户类型作为第二个分组

输入时会出现建议。选指向正确字段的那个，因为 "industry" 可能存在于多个对象上。图表立刻变化，之后可以继续用普通的透镜工具。

您在 Fields 面板中设置的标签和颜色在这里也生效。这是先做那项工作的好理由：人们输入的是 "rep name"，不是 `OwnerId.Name`。

如果答案看起来奇怪，读一下图表标注它在度量什么。常见原因是从建议中选了一个相似的字段，而不是计算错误。
