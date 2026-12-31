---
title: 什么是多重共线性？用销售数据举例
nav: 多重共线性
description: 每个客户主管只在一个地区工作，所以两列讲同一故事。看透镜如何显示，以及为何它让模型影响不可靠。
lang: zh
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/zh/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: 一条很强的新洞察
- at: 763
  label: 某主管为何这么好
- at: 811
  label: 100% 的线索
- at: 824
  label: 用透镜核对
- at: 849
  label: 这个问题有名字
questions:
- q: 什么是多重共线性？
  a: 两个或更多输入列携带几乎相同的信息。模型分不清影响该归谁，所以单个系数变得不稳定，即使预测仍好。
- q: 训练前如何发现？
  a: 在透镜中按两列分组。如果一列的每个值只与另一列一个值同时出现，就重叠了。对数字检查相关性。
snippets:
- title: 每个主管是否只在一个地区销售？
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
新故事有个客户主管的漂亮图表。交易最多的人也高于平均，其中一位 McKenzie 比其余好 12%。她的原因图表说主要就是她本人。

接着是线索。德国占所有行的 18%，却占 McKenzie 行的 100%。她只在那里销售。

要看是否人人如此，建一个透镜：

1. 在 Analytics Studio 打开数据集。
2. 做按客户主管分组的条形图。
3. 把地区作为第二分组添加。

每个人只有一个地区。一个地区有几个人。所以人已经告诉您地区，两列争着解释同样的赢单。所以德国的影响变化这么大。

保留一个。按市场做计划时地区更好。辅导时客户主管更好，但人换岗后会很快过时。
