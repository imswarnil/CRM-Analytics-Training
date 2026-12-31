---
title: 在透镜中设置货币格式并查找 API 名称
nav: 货币和 API 名称
description: 通过自定义格式给度量加上货币符号，应用到整个数据集，并了解 SAQL 为什么仍需原始 API 名称。
lang: zh
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/zh/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: 打开数字格式
- at: 755
  label: 输入您自己的符号
- at: 804
  label: 为所有人保存
- at: 833
  label: 检查结果
- at: 861
  label: SAQL 保留 API 名称
questions:
- q: 您重命名了字段，但用新名称的 SAQL 查询失败。为什么？
  a: 改的是标签，不是 API 名称。无论标签叫什么，SAQL 都用 API 名称，例如 'AccountId.Name'。
- q: 欧元格式会把金额换算成欧元吗？
  a: 不会。它只改变数字的显示方式。要换算，请在配方中计算，或使用 Salesforce 的换算货币字段。
snippets:
- title: 使用 API 名称，而不是标签
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
没有货币符号的金额让人只能猜。为数据集一次性解决：

1. 在透镜中打开 **Fields**，选择度量，这里是 Amount。
2. 选一个数字格式。有几种现成的货币样式。
3. 如果缺少您要的，新建自定义格式，粘贴需要的符号，例如 €。
4. 保存，并确认更改应用到所有地方。

刷新页面，查看金额总和。如果您没有保存透镜，重新打开数据集；格式仍在，因为它属于数据集。

格式只是显示设置。它在数字前面放一个欧元符号，但不换算任何东西。如果数据是美元，图表现在就错了。

新标签不会改变字段名。在 SAQL 中，客户名称仍是 `AccountId.Name`，即使每个图表都写着 "Account Name"。当查询找不到字段时，检查您是否用了 API 名称。
