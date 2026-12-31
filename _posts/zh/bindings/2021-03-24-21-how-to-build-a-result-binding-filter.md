---
title: 一步步构建结果绑定筛选器
description: 创建隐藏查询，给目标图表加一个筛选器作模板，再把它的值换成对隐藏查询结果的绑定。
lang: zh
section: bindings
number: 21
slug: how-to-build-a-result-binding-filter
nav: 添加筛选器
icon: list-tree
permalink: "/zh/bindings/how-to-build-a-result-binding-filter/"
video: _PUHjhqmH9I
start: 189.6
end: 495.4
moments:
- at: 189
  label: 创建隐藏查询
- at: 225
  label: 确认点击暂无效果
- at: 266
  label: 添加筛选器作模板
- at: 311
  label: 复制筛选器再移除
- at: 358
  label: 粘贴到正确查询
- at: 399
  label: 写绑定
questions:
- q: 带结果绑定的筛选器中，哪个字段名放在前面？
  a: 您正在过滤的查询的字段。column 函数里的字段属于隐藏查询，两个名称可能不同。
- q: 为什么写绑定前先加普通筛选器？
  a: 设计器替您写出正确 JSON。您只替换值，保留括号和运算符。
snippets:
- title: 商机图表上的筛选器
  lang: json
  code: |
    "filters": [
      [
        "Name",
        "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
        "in"
      ]
    ]
---
筛选器的 JSON 容易写错，所以让设计器写第一版。

1. 在产品数据集上按商机名称分组创建查询。命名如 `Result_Step` 并不放到页面。
2. 打开目标图表，按商机名称加筛选器并任选一个值。
3. 打开 JSON，复制该查询的 `filters` 部分。
4. 取消，让测试筛选器不保存。
5. 再打开 JSON，找到目标查询并把筛选器贴进去。
6. 把值列表换成绑定。

看两个字段名。商机数据集中字段是 `Name`。产品数据集中同一信息是 `Opportunity.Name`。第一个是您过滤的字段，第二个是值的来源。

如果有商机记录 ID，它比名称更安全，因为两个商机可能同名。
