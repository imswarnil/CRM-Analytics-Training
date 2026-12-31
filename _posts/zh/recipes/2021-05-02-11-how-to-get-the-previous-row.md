---
title: 在配方中用 lag 取上一行
nav: 用 lag 取上一行
description: 打开多行公式并用 lag 读取前一行。按商机分区、按日期排序，否则拿到别的交易的值。
lang: zh
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/zh/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: 同一批交易的快照
- at: 605
  label: 上一个金额
- at: 646
  label: 打开多行公式
- at: 764
  label: 按商机分区
- at: 789
  label: 按快照日期排序
- at: 873
  label: 对阶段做同样处理
questions:
- q: 配方中的窗口函数是什么？
  a: 能读取同组其他行（例如前一行或累计值）的公式。与聚合不同，它保留每一行。
- q: lag 返回了另一个商机的金额。哪里错了？
  a: 缺少分区或用错了字段。按商机 ID 分区，公式就永远不会跨两笔交易读取。
snippets:
- title: 上一个金额（打开 Multiple row formula）
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: Salesforce Blogger：CRM Analytics 数据平台最佳实践
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
示例文件在几个日期保存同几个商机。您想在每行看到前一个日期的金额。

普通公式一次只看一行。要读其他行，打开 **Custom Formula** 并开启 **Multiple row formula**。然后设置：

- **公式：** `lag(Amount)`，读取前一行。
- **Partition by：** 商机。行按组分开，一笔交易永远不会拿到另一笔的值。
- **Order by：** 快照日期，升序。没有顺序，“之前”毫无意义。

选输出类型，字段命名为 "Previous Amount"，点 Apply。对阶段字段做同样处理，输出选文本。

每笔交易的第一行之前没有东西，所以是 null。那不是零。对文本可以设默认值如 "N/A"。

`lead` 在相反方向同样工作。Salesforce 在关于窗口函数的帮助页面列出其他函数，例如 `first_value` 和 `rank`。
