---
title: Titanic 练习：加载 CSV 并检查数据
nav: 加载 Titanic 数据
description: 把 Titanic CSV 加载到 CRM Analytics，设置正确字段类型，并在建故事前检查两种结果是否都有足够行。
lang: zh
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/zh/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: 获取 Titanic 文件
- at: 43
  label: 从 CSV 创建数据集
- at: 100
  label: 结果设为文本
- at: 145
  label: 只是标签的数字
- at: 240
  label: 建故事前先探索
- at: 268
  label: 结果是否均衡？
questions:
- q: 为什么 1、2、3 的舱位应该是维度？
  a: 它是标签。把舱位相加或取平均毫无意义。邮政编码也一样。
- q: 什么是不均衡数据集？为什么是问题？
  a: 某个结果非常少，例如 887 行中只有 10 行。模型可学的很少，它总是预测常见结果就能显得准确。
links:
- title: Stanford CS109：含 887 名乘客的 Titanic 数据集
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
本练习使用公开的 Titanic 乘客名单。问题：谁更可能生还？

1. 在 Analytics Studio 中创建数据集，选 CSV 文件。
2. 看 **Survived**。原始文件中它是 0 或 1。先在 CSV 中改成 No 和 Yes，让它作为有两个值的文本读入。
3. 把 **Pclass** 设为维度。数字 1、2、3 是舱位的名称。
4. 亲属人数和票价保持为度量。
5. 上传文件。

视频也把年龄设为维度。您也可以保留为数字，Einstein Discovery 会把年龄分段。

接着在构建任何东西前探索数据集。按 Survived 分组：545 名乘客遇难、342 名生还，所以两种结果都有足够行。同时查看性别和舱位。

常见错误是相信上传建议的字段类型。它看到数字就设为度量，即使是邮政编码。
