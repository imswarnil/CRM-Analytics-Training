---
title: 显示上一阶段和金额变化
description: 构建三个 computeRelative 字段：上一阶段、升降状态和金额变化百分比。然后注册数据集并运行。
lang: zh
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: 上一阶段和变化
icon: trending-up
permalink: "/zh/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: 从来源字段取上一阶段
- at: 1587
  label: 用 SAQL 判断升、降、不变
- at: 1613
  label: 在文本中加箭头图标
- at: 1662
  label: 金额变化百分比
- at: 1715
  label: 注册数据集并运行
questions:
- q: 在 computeRelative 中，什么时候用来源字段，什么时候用 SAQL 表达式？
  a: 要从另一行复制一个值时用来源字段。要比较或计算时用 SAQL 表达式，例如 current(Amount) 减 previous(Amount)。
- q: 如何写相对前一行的变化百分比？
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100。给没有前一金额的第一行设默认值。"
snippets:
- title: 状态与百分比变化
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
computeRelative 节点中的每个字段是两种类型之一。

**来源字段。** 原样复制一个值。对上一阶段，选阶段字段，把偏移设为 previous，默认值用 "N/A"。

**SAQL 表达式。** 比较或计算。用 `current()` 或 `previous()` 包住每个字段。

- 状态字段是一个 `case`：比之前多为上升，少为下降，其他为不变。甚至可以在文本里粘贴箭头字符。
- 百分比字段取差值，除以旧金额再乘 100。类型设为 Numeric，并选要保留几位小数。

每笔交易的第一个快照没有更早的金额，所以设默认值。零在图表中好用，但看起来也像“没有变化”。

最后加 register 节点，然后更新、运行，并手工核对几行。
