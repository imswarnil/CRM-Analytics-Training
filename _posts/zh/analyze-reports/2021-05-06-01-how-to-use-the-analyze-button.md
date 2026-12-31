---
title: Einstein Discovery 报表分析：使用 Analyze 按钮
nav: 分析报表
description: 在 Salesforce 报表上点 Analyze，看看哪些值比预期出现得更多或更少，然后搜索和筛选洞察。
lang: zh
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/zh/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: 它以前叫什么
- at: 28
  label: Analyze 按钮
- at: 42
  label: 出现频率分析
- at: 79
  label: 搜索某个值
- at: 106
  label: 只显示负面洞察
questions:
- q: 在报表上使用 Analyze 按钮之前，您需要什么？
  a: 一个 CRM Analytics Plus 许可证、"Can Run Einstein Discovery for Reports" 权限，以及至少 2 列、50 行的表格或摘要报表。
- q: 使用 Einstein Discovery for Reports 需要数据集吗？
  a: 不需要。它直接分析报表本身的行，所以不用先同步数据或构建配方。
- q: 被分析的报表有什么大小限制？
  a: 最多 50 列、500,000 行。请去掉 ID 列，以及不同值超过 100 个的列。
links:
- title: Trailhead：发现报表中的新洞察
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
获得洞察不需要数据集。Einstein Discovery for Reports（以前叫 Einstein Data Insights）可以直接用在普通的 Salesforce 报表上。

1. 打开报表，点击 **Analyze**。
2. 第一次使用时，它会自动开始出现频率分析。
3. 阅读面板中的洞察。

出现频率分析就是数行数。它告诉您哪些值比您预期的出现得更多或更少。在示例中，汽车配件是最常见的供应类别。它在赢单交易和 Mid-Atlantic 地区中也更常见。

要找到您需要的内容，可以在搜索框中输入列名或值，或用筛选器区分正面和负面洞察。在这种分析里，负面并不代表不好，只是表示这个值比其他值出现得少。

如果按钮没有出现，先检查许可证和权限。然后检查报表类型：它必须是表格或摘要报表，且至少有 50 行。
