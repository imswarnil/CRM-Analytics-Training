---
title: 调试绑定：缺失的括号及其他错误
description: 新的结果绑定报错。按沉着的顺序检查绑定：查询 ID、字段名、转义引号和每个括号。
lang: zh
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: 找出错误
icon: search
permalink: "/zh/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: 第一次测试失败
- at: 511
  label: 查名称
- at: 568
  label: 找缺失的括号
- at: 601
  label: 筛选器生效
- at: 629
  label: 加到每个图表
- at: 655
  label: 留意行数和速度
questions:
- q: 绑定报错。按什么顺序检查？
  a: 先查询 ID，再字段名，再引号和括号，最后形状是否适合属性。与能用的绑定比较是最快的测试。
- q: 您给一个图表加了结果绑定。为什么其他图表不响应？
  a: 绑定是一个查询内的筛选器。每个应跟随点击的查询都要有自己的一份。
snippets:
- title: 错误与修复
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: 交互错误
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
绑定是手打的，组件报错。人人都会遇到。按固定顺序检查，别随机乱改：

1. **查询 ID。** 在文件里搜。如果唯一匹配是您的绑定，ID 就错了。
2. **字段名。** 与源查询比较，包括大小写和点。
3. **引号。** JSON 内每个都要反斜杠。
4. **括号。** `column` 函数在 `.asObject()` 前末尾需要一个方括号和一个圆括号。这里少了一个。

修好后点 "Accessories" 只显示含配件交易的行业。

它只对一个图表生效。把筛选器复制到每个应跟随点击的商机查询。

别加太多。每次点击先运行隐藏查询、再运行图表，用户能感到等待。一个隐藏查询能服务几个图表。
