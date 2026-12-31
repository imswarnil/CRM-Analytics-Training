---
title: 把个案数量添加到每个客户
nav: 每个客户的个案数
description: 用 Look Up Multiple Values 把个案连接到客户，注册数据集并核对结果。客户放左边，个案放右边。
lang: zh
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/zh/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: 客户在左，个案在右
- at: 505
  label: 设置两个键
- at: 560
  label: 选择 Look Up Multiple Values
- at: 573
  label: 注册并运行
- at: 633
  label: 不要按汇集的文本分组
- at: 675
  label: 核对数字
questions:
- q: 如果您从客户到个案用了单值查找，个案数会显示什么？
  a: 每个客户最多为 1，因为只取一条匹配的个案。多值操作才会把它们全部相加。
- q: 某个客户没有个案。查找后您得到什么？怎么处理？
  a: 字段是空的，不是 0。如果要显示或参与计算，就在后续步骤中把空值替换为 0。
snippets:
- title: 作为数据流节点的多值查找
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
现在把个案汇总到所属客户。

1. 添加一个 **augment** 节点。
2. **Left** 是客户节点，键为 `Id`。
3. **Right** 是添加了计数标记的节点，键为 `AccountId`。
4. 把关系命名为 `Cases`。
5. 右侧只取计数字段。
6. 把操作设为 **Look Up Multiple Values**。
7. 添加一个 **register** 节点，给数据集命名，然后更新并运行数据流。

要核对结果，探索新数据集，按客户名称分组，显示个案计数的总和。拿两三个客户与 Salesforce 对比。

第 6 步是关键。用默认操作 Look Up Single Value 时，作业不报错就结束了，每个客户最多只显示一个个案。

在配方中，用类型为 Lookup 的 Join 节点及其多值选项来做。左右的规则不变：您想每个占一行的对象放在前面。
