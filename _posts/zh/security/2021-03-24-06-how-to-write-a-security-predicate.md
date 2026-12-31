---
title: 安全谓词语法：引号和空格
nav: 谓词语法
description: 字段用单引号，值用双引号，运算符两侧各留一个空格。避免谓词报错的语法规则。
lang: zh
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/zh/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: 角色路径长什么样
- at: 632
  label: 空格、引号和转义
- at: 645
  label: 找到安全指南
questions:
- q: 为什么谓词 'Amount'>100 会失败？
  a: 运算符两侧至少要各有一个空格。正确写法是 'Amount' > 100。
- q: 在用户看到数据集之前，如何测试安全谓词？
  a: 以不同类型的用户登录，例如销售人员、经理和没有任何记录的人，把他们看到的行数与 Salesforce 比较。
snippets:
- title: 同一谓词写在两个地方
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: 带括号的两个条件
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: Salesforce：Analytics 安全指南（PDF）
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
谓词很短，少一个字符就会出错。最重要的规则如下：

- 字段名放在**单引号**中，文本值放在**双引号**中。
- 在 `==`、`>`、`&&` 和 `||` 的两侧各留一个**空格**。
- 整个表达式**区分大小写**：字段名和值都是。
- 最多 5,000 个字符。
- 名称中的撇号前需要加反斜杠。

在数据流的 JSON 中写谓词时，它位于一段本身已带双引号的文本内部。里面的引号在那里需要反斜杠。在数据集的编辑页面上则不需要，所以从一处复制到另一处的那一行必须修改。

保存时不一定会报错。用户可能最先遇到它，表现为每个图表都出错。所以每次修改后马上在数据集上打开一个透镜。

运算符的完整列表在 Salesforce 安全指南的末尾。
