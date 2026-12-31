---
title: 环比变化（period over period）
description: 在比较表中计算逐月变化：编辑克隆出的列，选 Period Over Period 函数，并以百分比显示。
lang: zh
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: 环比
icon: percent
permalink: "/zh/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: 编辑克隆列
- at: 171
  label: 简单公式使用大写字母
- at: 185
  label: 数字、日期和文本函数
- at: 223
  label: 现成的窗口函数
- at: 249
  label: 选择环比
- at: 262
  label: 哪个数字格式生效
questions:
- q: SAQL 中的窗口函数做什么？
  a: 它跨分组结果的多行进行计算，例如累计值、排名或相对上一行的变化。它使用 over 子句，带行范围、分区和排序。
- q: 为什么环比列的第一行是空的？
  a: 前面没有行可比较，所以结果为 null。可以隐藏它，或者在零确实正确时用 coalesce 替换。
- q: 您改了数据集字段上的数字格式，但比较表忽略了它。为什么？
  a: 比较表列中设置的格式优先于数据集字段的格式。请在列本身上修改。
snippets:
- title: SAQL 中的月环比变化
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: 简单的列公式
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
A 列是按月的金额总和，B 列是它的副本。现在把副本改成相对上月的变化。

1. 打开克隆列的菜单，选择 **Edit this Column**。
2. 给它起个名字。
3. 打开 f(x) 列表，选择 **Period Over Period**。
4. 选度量、月环比和百分比变化。
5. 选百分比格式并应用。

同一面板也接受用列字母写的简单公式，例如 A/B 或 A-B。字母必须大写。它还有数字、日期和文本函数，以及其他现成函数：累计值、组内排名、组内占比和滑动窗口。

这里设置的格式优先于数据集字段保存的格式，所以如果看起来不对，请在这里改。

第一个月没有值。这是对的，因为它前面没有月份。
