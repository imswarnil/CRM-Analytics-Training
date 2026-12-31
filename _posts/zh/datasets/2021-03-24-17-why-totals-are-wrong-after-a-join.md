---
title: 为什么连接后的数据集总计是错的
nav: 连接后总计错误
description: 连接后的行会重复金额，简单求和就翻倍。在透镜中看到这个错误，并学会如何重新得到正确总计。
lang: zh
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/zh/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: 支持查找的理由
- at: 1717
  label: Frank 探索一个干净的数据集
- at: 1756
  label: 同样的问题，错的数字
- at: 1793
  label: 两个数据集并排
- at: 1866
  label: 按商机分组，取平均
- at: 1905
  label: 改用比较表
questions:
- q: 仪表板上的收入比 Salesforce 中高。可能的原因是什么？
  a: 连接后行重复。比较行数与商机 ID 的唯一计数，然后在配方中修正粒度，或在查询中去重。
- q: 当行重复时如何正确对金额求和？
  a: 先把数据缩减为每个商机一行，取金额的平均值或最大值，再对这些值求和。更好的办法是用每个商机一行的数据集。
snippets:
- title: 每个商机的金额只计一次
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
想象 Frank，一个自己探索数据的销售用户。在每个商机一行的数据集上，他按客户分组、对金额求和，读到客户 1 是 1,500。这是正确的：500 加 1,000。

给他连接了商机和个案的数据集，同样的点击显示 3,000。因为该客户有两个个案，每个商机存了两份。没有任何警告，Frank 也没理由怀疑这个数字。

要在透镜中修正，他必须按客户和商机分组，用金额的平均值代替总和。这样每个商机对了，但还得把它们加起来。比较表或 SAQL 能完成这一步。大多数用户走不到那么远。

这就是基础数据集应该用查找的原因。简单问题就有简单而正确的答案。

像 Frank 那样测试新数据集：一个求和、一个分组，与 Salesforce 报表比较。如果不一致，查找重复行。
