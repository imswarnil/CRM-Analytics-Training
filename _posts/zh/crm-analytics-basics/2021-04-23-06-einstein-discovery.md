---
title: "什么是 Einstein Discovery？"
description: "Einstein Discovery 从数据集中找出影响结果的因素，据此建立模型，并向用户展示预测及其背后的原因。"
lang: zh
section: crm-analytics-basics
number: 6
slug: einstein-discovery
nav: "Einstein Discovery"
icon: sparkles
permalink: /zh/crm-analytics-basics/einstein-discovery/
video: "aPwndqsmaGk"
start: 861
end: 989
moments:
  - at: 861
    label: "故事能告诉您什么"
  - at: 889
    label: "将模型部署为预测"
  - at: 939
    label: "标准报表中的洞察"
questions:
  - q: "故事和预测有什么区别？"
    a: "故事解释过去的数据中是什么影响了结果。部署后的模型利用这些规律为新记录打分，并显示每个分数的主要原因。"
  - q: "Einstein Discovery 可以预测哪些类型的结果？"
    a: "可以是一个数字，例如交易金额；可以是两种结果之一，例如赢单或丢单；也可以是多个类别中的一个。"
links:
  - title: "Trailhead：Einstein Discovery 的功能和洞察"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-quick-look/meet-einstein-discovery
---
第三层是智能层，对应的工具是 Einstein Discovery。工作顺序如下：

1. 基于一个数据集创建**故事**。它会显示哪些因素对结果影响最大，并加以解释。
2. 检查故事背后的**模型**。只要您选择需要预测，每个故事都会有一个模型。
3. 把它**部署**为预测。用户看到的是分数、原因和建议的操作，不会看到统计细节。
4. 持续**监控**。关注运行了多少次预测、有没有警报，以及准确度是否在下降。

普通的 Salesforce 报表也有对应的版本。拥有相应权限的用户在报表上点一下按钮，就能看到趋势和差异，还能与上一次运行的结果比较。

Salesforce 后来把“故事”改名为“模型”，所以视频里说“故事”的地方，新界面可能显示“模型”。常见的错误是做完第 3 步就停下，因为没人关注的模型会悄悄变差。
