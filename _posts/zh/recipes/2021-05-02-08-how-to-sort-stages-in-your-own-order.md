---
title: 用配方按自定义顺序排序阶段
nav: 自定义排序顺序
description: 图表把阶段名从 A 到 Z 排序。用 case 公式给每个阶段前加编号，漏斗就按销售流程排列。
lang: zh
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/zh/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: 为什么 A 到 Z 对阶段不对
- at: 1465
  label: 打开自定义公式
- at: 1479
  label: 每个阶段写一行
- at: 1529
  label: else 兜住其他阶段
- at: 1569
  label: 检查新列
questions:
- q: 如何在图表上按流程顺序显示销售阶段？
  a: 在配方中建一个在每个阶段名前加编号的字段，再按它分组和排序。
- q: 为什么阶段名前写 01 而不是 1？
  a: 字段是文本，逐字符排序。值达到十个或更多时，"10" 会排在 "2" 之前。两位数避免这一点。
snippets:
- title: 前面带编号的阶段
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
漏斗应从第一个阶段走到最后一个。图表不知道您的销售流程，所以按字母或大小排序。

解决办法是新建文本字段，把位置放在名称前面："01 - Prospecting"、"02 - Qualification" 等。对它从 A 到 Z 排序，到处顺序都对。

1. 选阶段列，打开 **Custom Formula**。
2. 写一个 `case`，每个阶段一个 `when`。用字段的 API 名称 `StageName`，不是标签。
3. 加 `else` 兜住没列出的。
4. 输出类型设为文本，命名字段，点 Apply。

从 Salesforce Setup 复制阶段名。错一个字母，行就进了 `else`。

弱点是维护。明年有人加一个阶段，在您编辑配方前它会落到 "Other"。给它一个清楚的标签如 "99 - Not mapped"，缺口就容易看到。
