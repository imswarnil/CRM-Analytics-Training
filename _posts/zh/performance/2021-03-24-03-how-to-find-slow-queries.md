---
title: 用 Dashboard Inspector 查找慢查询
description: 打开 Dashboard Inspector 查看每个查询耗时，找出最慢的一个。同时处理好大文件和连接键，并用真实数据量测试。
lang: zh
section: performance
number: 3
slug: how-to-find-slow-queries
nav: Dashboard Inspector
icon: scan-search
permalink: "/zh/performance/how-to-find-slow-queries/"
video: 7GnANeEAS60
start: 270.6
end: 366.2
moments:
- at: 270
  label: 上传前对大文件排序
- at: 287
  label: 替换组合键
- at: 305
  label: 用大数据集测试
- at: 319
  label: 打开 Dashboard Inspector
- at: 337
  label: 找出最慢的查询
questions:
- q: Dashboard Inspector 向您显示什么？
  a: 仪表板上运行过的查询以及每个查询的耗时。它帮您决定先修哪个查询。
- q: 两个数据集要按两个字段匹配，怎么连接？
  a: 可以把两个字段都作为键，但数据量大时，最好两边都先把它们合并成一个文本字段，再按它连接。
snippets:
- title: 由两个字段组成的一个键
  lang: saql
  code: '''AccountId'' + "-" + ''ProductCode''

    '
---
不要猜哪个图表慢。Dashboard Inspector 会告诉您。

1. 在查看模式下打开仪表板。
2. 打开菜单，选择 Dashboard Inspector。
3. 查看查询列表和各自的耗时。
4. 从最大的数字开始。简化那个查询，或把它的工作移到配方中。
5. 重新加载并比较。

一次只修一个查询，否则您不知道哪个改动起了作用。如果仪表板有多个页面，请逐页检查，因为您只能看到当前打开的那一页。如今这个检查器还带有性能检查，会列出建议。

针对大数据的另外三个技巧：

- **大文件：** 上传前，按人们最常筛选的字段排序，例如地区、国家或日期。
- **多字段连接：** 两边各建一个键字段，再按它连接。
- **尽早用大量数据测试。** 如果第一次大规模测试发生在生产环境，发现问题的就是您的用户。
