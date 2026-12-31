---
title: 配方输出：数据集、CSV 或其他系统
nav: 输出选项
description: 输出节点可以写数据集、CSV 文件或给另一个系统的行。了解各自用途，以及为什么 CSV 不会直接下载。
lang: zh
section: recipes
number: 14
slug: where-a-recipe-can-send-data
icon: share
permalink: "/zh/recipes/where-a-recipe-can-send-data/"
video: ZjndHJc6UHs
start: 216.7
end: 317.4
moments:
- at: 216
  label: 三种输出
- at: 233
  label: 何时把数据发到外部
- at: 257
  label: CSV 输出的去向
- at: 289
  label: 可以下载它的用户
questions:
- q: 配方写成 CSV 后，人们怎么拿到文件？
  a: 文件保存在 Salesforce 中。您在输出节点指定的用户通过公共 API 下载，例如用开发者工具。
- q: 一个配方能写多个结果吗？
  a: 能。在配方中分支，给每个分支自己的输出节点。这样只加载一次来源，比读同样数据的两个配方便宜。
---
Output 节点决定结果去哪里。

- **Dataset。** 通常的选择，用于仪表板和透镜。
- **Output connection。** 把行发送到另一个系统。视频提到 Snowflake 和 Amazon S3。现在更多了，例如 Azure Data Lake 和 Salesforce 本身。
- **CSV。** 把行写到一个或多个文件。

CSV 选项让人意外，因为没有文件落到您电脑上。Salesforce 存储结果，您通过 API 取。在节点中选择：

1. 可以下载文件的用户。
2. 文件是否带标题行。
3. 大结果如何拆成多个文件。

如果拆分了，您下载每部分再自己拼起来。

所以 CSV 输出适合开发者或定时脚本。偶尔要个小文件，从透镜导出更容易。如果数据每晚发到同一系统，用输出连接，别用文件。
