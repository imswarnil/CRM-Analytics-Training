---
title: SAQL timeseries：预测未来六个月
description: 根据历史预测一个度量。了解 length、seasonality 和预测区间的含义，以及为什么日期缺口是个问题。
lang: zh
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: 预测
icon: chart-spline
permalink: "/zh/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: 在比较表或 SAQL 中预测
- at: 1150
  label: 该函数做什么
- at: 1178
  label: length：预测多远
- at: 1192
  label: seasonality：重复出现的模式
- at: 1230
  label: 预测区间
- at: 1267
  label: 隐藏部分历史
questions:
- q: 对按月数据，seasonality=12 是什么意思？
  a: 模式每十二个月重复一次，即年度周期。按季度则用 4。0 表示没有季节性。
- q: 95 的预测区间给您什么？
  a: 额外两列，预测值上下的上界和下界。区间很宽说明预测不确定。
- q: 季节性预测需要多少历史数据？
  a: 至少两个完整周期。对有年度模式的按月数据，就是 24 个月。
snippets:
- title: 带 95% 区间的未来六个月
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: SAQL 指南：timeseries
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` 研究度量的过去值，并把线延续下去。可以在比较表中设置，所以很少需要手写。了解这些设置仍有帮助。

- **length**：预测多少个期间。按月数据时，6 表示六个月。
- **seasonality**：模式多少个期间重复一次。有年度模式的按月数据是 12。没有模式用 0，或省略让函数自己选。
- **predictionInterval**：80 或 95。它增加上界和下界。

日期不能有缺口。如果缺少某个月，先用 `fill` 补上。

如果当前月份还没结束，把 `ignoreLast` 设为 true。否则半个月看起来像突然下跌。

函数使用全部历史。要只显示最近几个月，请在预测之后筛选，而不是之前。

完整的预测需要 CRM Analytics Growth 或 Plus 许可证。没有的话只能得到一个期间。
