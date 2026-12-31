---
title: 用 SAQL case 在表格中添加符号
description: 用 case 表达式在值表格的数字旁放箭头或表情符号，并用 coalesce 在比较前处理空值。
lang: zh
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: 表格中的符号
icon: smile
permalink: "/zh/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: 更容易扫视的表格
- at: 996
  label: coalesce 和 case
- at: 1020
  label: 在值表格上构建
- at: 1048
  label: 做好的表格
questions:
- q: 在哪个 SAQL 语句中可以使用 case？
  a: 在 foreach 中。不能在 filter、group 或 order 中使用。先用 case 创建字段，再在下一条语句中使用它。
- q: 当没有任何条件成立且没有 else 时，case 返回什么？
  a: Null。请添加 else，让每一行都得到一个值。
snippets:
- title: 带符号的大小标签
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: SAQL 指南：case
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
长长的数字表格很难扫视。数字旁的小符号让人一眼看出该看哪里。

不需要图片。SAQL 可以把任何字符写成文本，包括箭头和表情符号：

1. 创建查询，切换到带所需字段的值表格。
2. 打开 SAQL 模式。
3. 用 `case` 添加一个字段。每个 `when` 检查一个条件，`then` 给出符号。
4. 以 `else` 和 `end` 结束。
5. 运行查询。

空数字需要注意。null 无法比较，所以该行会落到 `else`。如果空金额应算作零，先用 `coalesce` 包起来。

给符号加一个词，例如 "High" 或 "Low"。单靠颜色帮不了分不清红绿的人，而且文本在导出的文件里也有效。

如果只是按阈值上色，组件上的条件格式更快，而且不需要 SAQL。
