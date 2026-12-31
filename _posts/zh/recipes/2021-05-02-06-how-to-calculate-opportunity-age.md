---
title: 在配方中计算商机天龄
nav: 商机天龄
description: 用配方中的 Date Difference 选项计算两个日期间的天数，无需代码，并修正算出负数的天龄。
lang: zh
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/zh/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: 交易打开了多久
- at: 1146
  label: 不写代码使用 Date Difference
- at: 1197
  label: 修正负数结果
questions:
- q: Date Difference 给出负的天数。哪里错了？
  a: 两个日期放反了。计算商机天龄时，从创建日期开始，把结束日期作为终点。
- q: 如何不写公式就计算两个日期间的天数？
  a: 在日期字段上添加转换，选 Date Difference。您挑两个日期即可，不需要懂语法。
links:
- title: Salesforce Blogger：解密配方中的日期
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
天龄是从创建日期到结束日期的天数。它告诉您一笔交易打开了多久。

1. 在配方中选创建日期，打开公式菜单。
2. 选 **Date Difference**。
3. 把结束日期选为终点。
4. 给字段命名，例如“Opportunity Age”，点击 Apply。
5. 在预览中检查新列。

**常见问题。** 如果结果是负数，说明起点日期选错了。删掉这个转换或编辑它，从创建日期开始。

做这件事不需要懂公式语法。只有当规则带条件时才用自定义公式，例如未结交易要算到今天。

在配方中做，每个仪表板显示的天龄一致。
