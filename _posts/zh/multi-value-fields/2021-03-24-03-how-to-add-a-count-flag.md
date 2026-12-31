---
title: 在数据流中给个案行添加计数标记
nav: 添加计数标记
description: 给每个个案一个值为 1 的字段。当个案汇总到所属客户时，这些 1 的总和就是个案数量。
lang: zh
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/zh/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 目标：每个客户的个案数
- at: 319
  label: 加载客户和个案
- at: 361
  label: 添加计算表达式
- at: 402
  label: 为什么值总是 1
- at: 444
  label: 小数位、默认值和保存
questions:
- q: 如果查找只能把数字相加，怎么统计子记录数量？
  a: 给每个子行添加一个值为 1 的数字字段。把这些 1 加起来就是行数。
- q: 数据流中的 computeExpression 和 computeRelative 有什么区别？
  a: computeExpression 处理单行的字段。computeRelative 可以查看同一组的其他行，例如前一个值。
snippets:
- title: 作为数据流节点的标记
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
目标是一个客户数据集，每个客户都知道自己有多少个案。查找可以把数字相加，但不会计数，所以我们先给它一些可相加的东西。

1. 新建一个数据流。
2. 添加一个加载 Accounts 数据集的 **edgemart** 节点，再添加一个加载 Cases 的节点。两个数据集都来自 Sales Analytics 应用。按 API 名称搜索，它可能与标签不同。
3. 添加一个 **computeExpression** 节点，以个案作为来源。
4. 添加一个数字字段，例如 `CaseCount`，表达式为 `1`。
5. 小数位设为 0，默认值设为 1，然后保存。

现在每个个案行都带着一个 1。如果客户 A1 有三个个案，三个 1 会在 A1 汇合，得到 3。

在配方中可以用公式字段做同样的事，或者不要标记，直接用 **Aggregate** 节点统计每个客户的行数。
