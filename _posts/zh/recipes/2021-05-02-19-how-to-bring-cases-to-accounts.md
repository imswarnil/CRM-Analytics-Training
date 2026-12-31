---
title: 把个案编号和数量带到客户上
nav: 客户上的个案
description: 给每个个案加值为 1 的计数器，然后用 Lookup Multiple Values。每个客户保持一行，并得到个案列表和总数。
lang: zh
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/zh/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: 客户层级的个案
- at: 586
  label: 为什么连接会重复客户
- at: 640
  label: 给每个个案加计数器
- at: 682
  label: 把个案连接到客户
- at: 711
  label: 选 Lookup Multiple Values
- at: 725
  label: 删掉不需要的字段
questions:
- q: 在配方中在哪里设置多值查找？
  a: 在 Join 节点。类型选 Lookup，然后选 Lookup Multiple Values。
- q: 您只需要每个客户的个案数。多值查找是最好的方式吗？
  a: 不是。按客户聚合个案再查找计数，更轻。当您还需要列表时（例如按个案编号筛选客户）才用多值。
snippets:
- title: 个案计数器（输出类型：number）
  lang: text
  code: '1

    '
---
您要每个客户一行，并在该行上带它的个案。对有两个个案的客户，连接给两行。单值查找保持一行但只带一个个案。多值查找保持一行并带两个。

1. 加载客户和个案。
2. 在个案上添加对每行返回 1 的公式。命名为 "Case Counter"。它是一位数字。
3. 删掉不需要的每个个案字段。保留客户 ID、个案编号和计数器。
4. 把个案连接到客户，客户放左边。选 **Lookup**，按客户 ID 匹配。
5. 选 **Lookup Multiple Values**，前缀设为 "Cases"。
6. 添加输出节点，保存并运行。

计数器存在是因为这种查找会把数字相加。五个带 1 的个案得到 5。

第 3 步是人们常跳过的。这种查找很重，每多一个字段就更慢。
