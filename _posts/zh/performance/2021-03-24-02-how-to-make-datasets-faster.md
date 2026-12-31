---
title: 让数据集查询更快
description: 把繁重的工作放在数据加载时，而不是打开仪表板时。创建标记字段，去掉不需要的小数，并用真实的数据测试。
lang: zh
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: 更快的数据集
icon: database-zap
permalink: "/zh/performance/how-to-make-datasets-faster/"
video: 7GnANeEAS60
start: 169.6
end: 270.8
moments:
- at: 169
  label: SAQL 中分组的顺序
- at: 182
  label: 减少小数位
- at: 196
  label: 为什么沙盒样本会误导人
- at: 244
  label: 在数据加载时创建标记
- at: 262
  label: 用于连接数据的共享字段
questions:
- q: 什么是基数（cardinality）？它为什么影响速度？
  a: 它是一个字段中不同值的数量。按有一百万个值的字段（例如记录 ID）分组，比按只有十个值的字段分组，工作量大得多。
- q: 仪表板在沙盒里很快，在生产环境里很慢。为什么？
  a: 沙盒通常数据行更少，取值也不够多样。请用接近生产环境的数据量和取值构成进行测试。
snippets:
- title: 用于筛选的标记
  lang: saql
  code: |
    case
      when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
      else "No"
    end
links:
- title: Trailhead：深入学习数据层
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
在数据加载时做一次的工作，就不用为每个用户重复做。

**尽早创建标记。** 如果一个图表要检查四个条件才能找出有风险的交易，就在配方或数据流中完成检查，把答案保存为 "Yes" 或 "No"。仪表板只按一个字段筛选，所有图表也用同一条规则。

**去掉小数。** 以天为单位的天龄不需要小数。

**注意分组顺序。** 在繁重的 SAQL 中，先按不同值最多的字段分组，再按您想要的方式排序结果。

**添加共享字段。** 每个数据集里都有地区、负责人或客户，就能不用绑定把它们连起来。

要避免的错误是用过于简单的样本测试。如果您复制一百万行，而它们全来自同一个州，按州的图表会显得很快。生产环境里有所有的州和许多其他值。请复制一个构成与真实数据相同的样本。
