---
title: SAQL 筛选：不包含（does not contain）
description: 视频里的筛选菜单有 contains 却没有反向选项。先设 contains，打开 SAQL，在条件前加感叹号取反。
lang: zh
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: 不包含
icon: ban
permalink: "/zh/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: 缺少的筛选器
- at: 575
  label: 先用 contains
- at: 601
  label: 在 SAQL 中取反
- at: 627
  label: 度量的空值筛选器
questions:
- q: 在 SAQL 中如何排除所有包含 "Closed" 的阶段？
  a: 在带括号的条件前加感叹号：!('StageName' matches "Closed")。
- q: matches 运算符区分大小写吗？
  a: 不区分。它在值的任意位置查找文本，不管大小写。它不支持通配符或查找单个字符。
snippets:
- title: 除匹配项以外的全部
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: SAQL 指南：比较运算符
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
您想要名称中不含 "en" 的所有行业。视频中的筛选菜单有 equals、does not equal 和 contains，没有 "does not contain"。

让菜单做大部分工作：

1. 在行业上添加 **contains** 筛选器和您的文本。
2. 先看结果。应该只看到您想去掉的东西，这里是 Energy 和 Engineering。
3. 切换到 SAQL 模式。筛选器使用 `matches` 一词。
4. 给条件加括号，前面加感叹号。
5. 运行查询，回到图表。

第 2 步值得花时间。短文本匹配到的比您预料的多。"en" 也是 "Entertainment" 和 "Government" 的一部分。如果不看就取反，您会删掉一些行，很久以后才有人发现。

数字不需要 SAQL。筛选菜单已经有 "is null" 和 "is not null"。
