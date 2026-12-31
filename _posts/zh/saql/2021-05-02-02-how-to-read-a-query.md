---
title: SAQL 查询结构：load、group、foreach、limit
description: 逐行阅读 SAQL 查询：加载数据集、尽早筛选、分组、用 foreach 构建列，然后排序、跳过和限制行数。
lang: zh
section: saql
number: 2
slug: how-to-read-a-query
nav: 读懂查询
icon: list-ordered
permalink: "/zh/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157.3
end: 337.1
moments:
- at: 157
  label: SAQL 是做什么的
- at: 181
  label: load：选择数据集
- at: 211
  label: group：从多行到少行
- at: 225
  label: foreach：每组一行
- at: 240
  label: 在前还是在后筛选
- at: 267
  label: offset：跳过行
- at: 311
  label: 在哪里找到查询
questions:
- q: foreach 语句做什么？
  a: 它定义结果的列。对每一行或每一组，生成您列出的字段，名称写在 as 之后。这一步叫投影。
- q: 在 foreach 之前和之后筛选有什么区别？
  a: 在 foreach 之前，它在计算前移除数据集行，也更快。在之后，它移除已完成的行，可以使用求和等计算列。
- q: 没有 limit 语句时，SAQL 查询返回多少行？
  a: 最多 10,000 行。设计器生成的查询文本中通常带 2,000 的限制。
snippets:
- title: 所有常见部分按顺序排列
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: SAQL 指南：编写第一个查询
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
从上到下阅读 SAQL 查询。每一行接收一组行，改变它，再给它一个名字。这个名字在每行常常都是 `q`，但可以是任何名字。

1. **load** 打开数据集。
2. **filter** 保留您需要的行。尽早做，因为行越少，后面每一步越快。
3. **group** 把行归在一起，例如每个部门一组。
4. **foreach** 构建输出：每组一行，带您命名的列。
5. **order** 排序。
6. **offset** 跳过行。很少需要，但做“前十名之后的全部”时很方便。
7. **limit** 到达指定行数后停止。

筛选器也可以放在 `foreach` 之后。那时它作用于已完成的结果，例如只留超过一百万的部门。

要在自己的组织里看，构建任意图表，把透镜切换到 SAQL 模式。在图表上改一处，看看哪一行变了。
