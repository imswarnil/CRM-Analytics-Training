---
title: 在配方中对文本值分桶
nav: 文本值分桶
description: 把 true 和 false 或任意值列表变成人能懂的标签。包括空值、剩余值以及替换原列的选项。
lang: zh
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: "/zh/recipes/how-to-bucket-text-values/"
video: RwAjt3m4uBU
start: 341.7
end: 622.7
moments:
- at: 341
  label: 添加节点或开分支
- at: 391
  label: 文本列的转换
- at: 466
  label: 把 true 和 false 变成 Yes 和 No
- at: 506
  label: 预览中看不到的值
- at: 544
  label: 空值和剩余值
- at: 569
  label: 保留还是替换原列
questions:
- q: 建分桶时列表里缺某个值。数据里就没有它吗？
  a: 不一定。列表来自预览样本，稀有值可能不出现。自己输入，配方会在全量数据上使用它。
- q: 没放进任何分桶的值会怎样？
  a: 如果不打开剩余值选项，那些行在新字段中保留原值。打开它给它们一个标签，例如 Other。
---
原始值常常不是用户想读的。分桶把每个值映射为一个标签。

点击连接节点后的加号，添加 **Transform** 节点。放在连线上的节点会改变它之后的一切。分支是单独的路径，另一条路径保持原样。

1. 在预览中选文本列。工具栏显示对文本能做什么。
2. 点击 **Bucket**。把 "true" 映射为 "Yes"，"false" 映射为 "No"。
3. 给空值一个标签，如 "N/A"。
4. 给剩余值一个标签，如 "Other"。
5. 选择是否保留原列，再给新字段命名。

新列出现在预览最右端，不在原列旁边。

屏幕上的值来自样本。如果您知道某个值存在却看不到，就手动输入。最终数据集要删掉没人需要的列，让用户不会看到两个相似的字段。
