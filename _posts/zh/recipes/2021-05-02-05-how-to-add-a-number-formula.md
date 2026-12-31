---
title: 添加数字公式并隐藏列
nav: 数字公式
description: 用自定义公式把一个金额减去另一个，设置精度和小数位，并用 Columns 标签页隐藏数据集不需要的字段。
lang: zh
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/zh/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: 要比较的两个金额
- at: 953
  label: 编写自定义公式
- at: 989
  label: 选择精度
- at: 1030
  label: 小数位和默认值
- at: 1068
  label: 在 Columns 中隐藏和显示字段
questions:
- q: 某些行上 Amount 减 InvoiceAmount 是空的。原因是什么？
  a: 两个字段之一是 null，例如因为查找没找到匹配。含 null 的计算返回 null，所以如果零是正确值，先替换空值。
- q: 如何找出配方中某个字段从哪里来？
  a: 打开节点的 Columns 标签页。它列出每个字段及来源，当两个输入名称相似时很有用。
links:
- title: Salesforce Blogger：CRM Analytics 数据平台最佳实践
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
查找在每行放了两个金额：来自 Salesforce 的和来自发票文件的。现在您要差值。

1. 选金额列，打开 **Custom Formula**。
2. 开始输入字段名并从建议中选。减去外部金额。
3. 输出类型设为数字。
4. 设置**精度**（总位数）和**小数位**（小数点后位数）。
5. 给字段命名，点 Apply。

选现实的精度。在数亿行上，多于所需的位数要占空间。太少更糟，因为大数字装不下。想想可能得到的最大值，再留一点余量。

**Columns** 标签页列出所有字段及来源。隐藏没有仪表板会用的字段。它们离开最终数据集，但随时可以再显示。
