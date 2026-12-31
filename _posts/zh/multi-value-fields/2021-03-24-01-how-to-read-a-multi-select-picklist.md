---
title: 把多选选项列表读入数据集
nav: 多选选项列表
description: 把多选选项列表标记为多值并设置分隔符，让 CRM Analytics 按每个选项计数，而不是把整段文字当作一个值。
lang: zh
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/zh/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: 这类字段从哪里来
- at: 43
  label: 在数据流中编辑字段
- at: 77
  label: 设置分隔符
questions:
- q: 按多选选项列表分组的图表显示出 "Email;Phone" 这样的条形。怎么修？
  a: 告诉 CRM Analytics 这个字段是多值的，并给出分隔符，Salesforce 选项列表用分号。这样每个选项就是独立的值。
- q: 为什么按多值字段分组的图表加起来可能超过总数？
  a: 有两个选项的记录在每个选项下各计一次。单看每个条形是对的，但不能把它们相加。
snippets:
- title: 数据流 digest 节点中的多值字段
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: Salesforce Developers：SAQL 中的多值字段
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
有些字段在一条记录中保存多个值：多选选项列表、团队成员列表，或名称用逗号分隔的 CSV 列。

不加处理时，CRM Analytics 会把这种字段当作一段长文本。"Customer;Partner" 会成为一个独立的值，与 "Customer" 和 "Partner" 并列，按 Customer 筛选时会漏掉这条记录。

修正要在读取对象的地方做，也就是数据流中：

1. 打开该对象的 digest 节点。
2. 进入已选字段，编辑您要处理的那个。
3. 把它标记为多值。
4. 输入分隔符。Salesforce 多选选项列表用分号。

现在，有两个选项的记录在两个选项下都能找到。如果一条记录是 "Customer"，另一条是 "Customer;Client"，对 Customer 计数得到 2。

简易数据集构建器没有这个设置，所以需要数据流编辑器。请用一条真实记录检查分隔符，因为分隔符错了不会报错，长文本只是原样保留。
