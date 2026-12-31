---
title: 在配方中把变化标为上升或下降
nav: 上升还是下降
description: 把值与前一行比较，把变化标为 Up、Down 或 No change，并处理没有可比对象的第一行。
lang: zh
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/zh/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: 与上一行的差
- at: 966
  label: 判断升降的 case
- at: 1019
  label: 修正字段名错误
- at: 1032
  label: 空值得到错误标签
- at: 1044
  label: 先检查 null
- at: 1081
  label: 添加输出并运行
questions:
- q: 为什么 null 判断必须放在 case 语句最前面？
  a: 第一个成立的条件生效，而与 null 的比较从不为真。没有该判断，这些行会落到 else，得到错误标签。
- q: 如何找出自上次快照以来金额下降的商机？
  a: 把每个金额与按商机分区、按日期排序的 lag 金额比较。把结果保存为字段并按它筛选。
snippets:
- title: 给变化打标签（打开 Multiple row formula）
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
能读到前一行后，就能说出发生了什么：金额升了还是降了？

再次使用 **Multiple row formula**，相同的分区和排序。按这个顺序写 `case` 判断：

1. 没有前一行："N/A"。
2. 当前金额更高："Up"。
3. 当前金额更低："Down"。
4. 其他情况："No change"。

null 判断必须放第一。视频一开始漏了它，每笔交易的第一行虽然没有可比对象却得到了一个标签。

方向也要小心。屏幕上的公式是用上一个金额减当前金额。结果小于零说明金额**上升**了，视频却标为下降。像代码片段那样直接比较两个值更不容易出错。

这里公式中的字段名区分大小写，所以用 "amount" 代替 "Amount" 报错。从列表中选名称。

运行前手工核对三行。
