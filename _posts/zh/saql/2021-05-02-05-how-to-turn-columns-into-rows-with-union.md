---
title: SAQL union：把两列变成两行
description: 为每一年建一个字段名相同的数据流，再用 union 拼起来。结果带有年份列，可用于任何图表。
lang: zh
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: 用 union 合并行
icon: rows-3
permalink: "/zh/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: 查询是怎么构建的
- at: 804
  label: stream 与限制
- at: 846
  label: 第一个 stream：去年
- at: 915
  label: 每次改动后都运行
- at: 952
  label: 第二个 stream：今年
- at: 993
  label: 用 union 拼在一起
- at: 1053
  label: 回到图表
questions:
- q: SAQL 中的 union 做什么？
  a: 它把两个或多个 stream 的行上下叠在一起。这些 stream 必须有相同的字段名和结构。
- q: SAQL 查询显示哪个 stream？
  a: 最后一个。它上面的 stream 只是中间步骤，这在分段测试查询时很有帮助。
- q: union 和 cogroup 有什么区别？
  a: union 把行上下追加。cogroup 按公共字段匹配两个 stream 的分组，把它们的值并排放在一起。
snippets:
- title: 两个 stream，一个结果
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: SAQL 指南：union
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
现有查询返回带去年和今年的一行。现在为每一年构建一个小 stream。

1. 第一个 stream 取去年。它创建一个表示年份的文本字段和一个表示金额的字段。
2. 第二个 stream 对今年做同样的事，字段名与前者完全相同。
3. `union` 把一个放在另一个下面。
4. 末尾的 limit 作用于最终的 stream。

文本值用双引号。字段名用单引号。混用会报错。

每加一行就运行一次查询。SAQL 只显示最后一个 stream，所以您边构建边看到每一部分。视频里 limit 行中的 stream 名写错，结果返回了旧的结果。当某个改动似乎没有效果时，先查这个。

选 Done 之前，从表格切回图表类型。之后对筛选器的改动必须在 SAQL 文本中做。
