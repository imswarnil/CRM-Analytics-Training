---
title: 配方中的 case 语句：处理空日期的日期差
nav: case 语句公式
description: 用自定义公式写 datediff，加一个 case 语句让没有结束日期的记录算到今天，并设置输出类型和默认值。
lang: zh
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/zh/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: 用公式写 datediff
- at: 1274
  label: 针对空结束日期的 case
- at: 1341
  label: else 分支
- at: 1371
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
---
自定义公式让您可以添加 Date Difference 选项没有的条件。

`datediff` 第一个参数是结束日期，第二个是开始日期。`now()` 是今天。`case` 语句选择用哪个结束日期：

1. 在转换中打开 **Custom Formula**。
2. 写 `case when` 结束日期为 null，那么取从创建日期到 `now()` 的天数。
3. 在 `else` 中取从创建日期到结束日期的天数。
4. 输出类型设为数字。不需要小数。
5. 给字段命名，点击 Apply。

**默认值。** 如果希望缺失值保持可见，就留空。零看起来像第一天就成交的交易。

**常见问题。** 标准商机上结束日期从不为空，因为它保存的是预计日期。请像代码片段那样检查关闭标记。
