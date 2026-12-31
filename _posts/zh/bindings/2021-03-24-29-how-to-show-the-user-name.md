---
title: 在仪表板上显示登录用户的姓名
description: 查询正在看仪表板的人的 User 对象，再用结果绑定把姓名显示在文本组件中。不需要点击。
lang: zh
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: 问候用户
icon: user-check
permalink: "/zh/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 计划：一个用户、一段文本
- at: 1625
  label: 添加文本组件
- at: 1653
  label: 创建 Salesforce Direct 查询
- at: 1739
  label: 按登录用户过滤
- at: 1855
  label: 在编辑器中打开文本
- at: 1893
  label: 绑定姓名
questions:
- q: User 对象的直接查询以谁的权限运行？
  a: 以查看仪表板者的权限，不是集成用户。对某字段无权限的人看不到其值。
- q: 问候语为什么用 .result 而不是 .selection？
  a: 没人点用户查询。它在仪表板打开时运行并返回一行，所以绑定从结果取姓名。
- q: 为什么文本组件中绑定不加额外引号？
  a: 它放在已有引号的文本内部。额外引号会弄坏 JSON 或显示在页面上。
snippets:
- title: 针对一个用户的直接查询
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: 文本组件
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
“嗨 Maria，这是您的 KPI”是人们喜欢的小细节，也是不错的第一个结果绑定。

1. 创建查询，选 **Salesforce Direct** 和 User 对象。这是实时查询，不是数据集。
2. 切换为值表格，只保留 ID、name 和 username。
3. 打开查询模式，给 ID 加条件。带感叹号的占位符代表登录用户。
4. 运行。应得到一行，就是您自己。
5. 添加文本组件，选中它并打开高级编辑器。
6. 在用户查询上创建交互：cell、第 0 行、name 字段、结果、字符串。
7. 把它贴到文本中词语之间。

分享前用第二个用户测试。您会看到姓名是否变化，以及他们是否有字段权限。

同一查询还能用在筛选器里，例如打开仪表板时用用户自己的国家。
