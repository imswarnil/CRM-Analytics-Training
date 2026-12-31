---
title: 在配方中计算商机天龄
nav: 商机天龄
description: 用 Date Difference 按钮或 datediff 计算两个日期间的天数，并用 case 语句让未结交易算到今天。
lang: zh
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/zh/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: 交易打开了多久
- at: 1146
  label: 不写代码使用 Date Difference
- at: 1197
  label: 修正负数结果
- at: 1246
  label: 用公式写同样的内容
- at: 1287
  label: 针对未结交易的 case
- at: 1364
  label: 输出类型和默认值
questions:
- q: 在配方中按什么顺序给 datediff 传日期？
  a: 先结束日期，后开始日期。反了会得到负数。
- q: 为什么检查结束日期是否为空不足以找出未结商机？
  a: Salesforce 要求每个商机都有结束日期，所以未结交易保存的是预计日期。用 IsClosed 判断交易是否结束。
snippets:
- title: 天龄（天），未结交易算到现在
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: Salesforce Blogger：解密配方中的日期
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
天龄是从创建日期到结束日期的天数。

**不写代码。** 选创建日期，打开公式菜单，选 **Date Difference**。把结束日期选为终点。如果结果是负数，说明起点日期选错了。

**用公式。** `datediff` 第一个参数是结束日期，第二个是开始日期。当规则带条件时需要这种写法。

未结交易需要条件：算到今天，只有已结束的交易才用结束日期。`case` 语句能做到。视频检查结束日期是否为空。标准商机上它从不为空，因为 Salesforce 用预计日期填入。请像代码片段那样检查关闭标记。

输出设为不带小数的数字。如果希望缺失日期保持可见，默认值留空。零看起来像第一天就成交的交易。

在配方中做，每个仪表板显示的天龄一致。
