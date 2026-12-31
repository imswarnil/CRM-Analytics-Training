---
title: 用比较表计算预测误差
nav: 绘制误差
description: 在比较表中用实际值减预测值并画出误差。锥形是正常的，但宽云需要仔细看。
lang: zh
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/zh/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: 打开比较表
- at: 854
  label: 添加公式：A 减 B
- at: 884
  label: 隐藏预测列
- at: 896
  label: 读零线
- at: 922
  label: 为什么锥形没问题
- at: 952
  label: 大数量需要改进
questions:
- q: 什么是残差？
  a: 实际值减预测值。正残差表示模型猜低了，负残差表示猜高了。
- q: 某城市几乎所有残差为正。说明什么？
  a: 模型对该城市每次都猜低，说明漏了关于它的什么。找缺失的列，或考虑单独模型。
snippets:
- title: SAQL 中每条记录的误差
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
第一个散点图比较两个数。判断一个数（误差）更容易。

1. 在透镜中打开 **Compare Tables**。
2. 点加号，添加公式列。
3. 输入 A 减 B，A 是真实平均，B 是预测平均。命名为 Error。
4. 隐藏预测列，图表不需要它。
5. 回到散点图。

现在零处的水平线是完美预测。线上方的点卖得比预测多，下方的卖得少。

预期锥形：左窄右宽。200 的销量误差 20 是 10%。400 的同样 10% 是 40。所以大销量的件数误差可以更大。

当云张开快得多时才是问题。示例中大数量处如此，所以模型在用户依赖前需要再来一轮。
