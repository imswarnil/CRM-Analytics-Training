---
title: 在数据流中计算商机天龄
description: 用 daysBetween 计算交易已打开多少天，添加上次运行日期，然后连接新节点并无错误地运行数据流。
lang: zh
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: 商机天龄（天）
icon: calendar-clock
permalink: "/zh/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: 创建数字类型的天龄字段
- at: 918
  label: daysBetween 如何读日期
- at: 976
  label: 精度、小数位和默认值
- at: 1010
  label: 添加运行日期
- at: 1058
  label: 连接新节点并运行
questions:
- q: 在 SAQL 中如何计算未结商机的天龄？
  a: 对创建日期和 now() 使用 daysBetween。先转换创建日期，例如 toDate(CreatedDate_sec_epoch)。
- q: 数字字段的精度（precision）和小数位（scale）是什么？
  a: 精度是字段能容纳的总位数。小数位是其中小数点后的位数。
- q: 数据流在一个新的日期字段上失败。先检查什么？
  a: 日期格式。它必须与值的写法一致，如果有时间部分也包括在内。
snippets:
- title: 未结和已结交易的打开天数
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
已结交易从创建日期算到结束日期。未结交易从创建日期算到今天。

给 `daysBetween` 传日期有两种方式。可以用以 `_sec_epoch` 结尾的字段，它是数字形式的日期。或者自己转换文本，那样格式必须完全匹配。创建日期带时间，结束日期不带。

类型设为 Numeric，小数位 0（因为要整天数），默认值 0。

第三个字段保存运行时间。把它放到仪表板上，显示数据有多旧。日期字段需要格式，编辑器不检查它。

现在连接节点。打开 register 节点改它的来源，或拖箭头，但要小心，因为删除按钮很近。每做一个小改动就更新数据流并运行。
