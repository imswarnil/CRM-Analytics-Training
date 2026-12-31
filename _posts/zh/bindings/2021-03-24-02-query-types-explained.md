---
title: 查询类型：aggregateflex、saql、soql
description: 查询类型决定绑定写法。学会认出仪表板 JSON 中的 aggregateflex、grain、saql、staticflex 和 soql 步骤。
lang: zh
section: bindings
number: 2
slug: query-types-explained
nav: 查询类型
icon: layers
permalink: "/zh/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex，紧凑形式
- at: 444
  label: Grain，旧的值表格
- at: 469
  label: SAQL 查询
- at: 519
  label: 带自定义值的自定义查询
- at: 574
  label: 直接查询和 Apex
- at: 674
  label: 示例：读取登录用户
questions:
- q: 什么是紧凑形式查询？
  a: 以分开的 JSON 属性（如 measures、groups 和 filters）存储的查询。点击构建图表时得到它，通常类型是 aggregateflex。
- q: 什么时候用 Apex 步骤？
  a: 当数据集和 SOQL 都给不了数据时，例如必须调用另一个 API 或运行复杂逻辑。需要 Apex REST 类和一位开发人员维护。
- q: soql 步骤参与分面联动吗？
  a: 不参与。它的结果仍能过滤其他查询，但您得自己写绑定。
snippets:
- title: 紧凑形式的同一问题
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: 以及 SAQL 形式
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
绑定查询前看 JSON 中的类型。类型告诉您值必须是什么形状。

- **aggregateflex** 是点击得到的。度量、分组和筛选器是分开的属性。大家叫它紧凑形式。
- **grain** 是较旧的单行表格类型。旧仪表板里仍能见到。
- **saql** 把整个查询作为一行文本保存。
- **staticflex** 是自定义查询。您自己输入值，常用于切换。以前叫静态步骤。
- **soql** 直接读 Salesforce 对象，以查看者的权限。
- **apex** 调用您自己的 Apex 类。

最后一个示例向 User 对象要一条记录，即登录的人。绑定随后能显示该姓名。

把绑定从紧凑查询复制到 SAQL 查询常常失败，因为一个期望列表，另一个期望文本。
