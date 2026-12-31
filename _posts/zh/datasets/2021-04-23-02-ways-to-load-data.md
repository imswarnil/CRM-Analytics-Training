---
title: 加载数据的几种方式
nav: 加载数据的方式
description: 比较数据同步、Salesforce 报表趋势化、CSV 上传、ETL 工具和输出连接，看看哪种方式适合哪类数据。
lang: zh
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/zh/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: 数据全貌
- at: 164
  label: 让 Salesforce 报表趋势化
- at: 239
  label: 数据同步作为暂存区
- at: 278
  label: 数据集构建器和配方
- at: 307
  label: ETL 工具和 API
- at: 338
  label: 把数据再发送出去
questions:
- q: 增量同步有什么好处？
  a: 它只带入自上次同步以来有变化的记录，所以作业完成更快，也能比完整重载运行得更频繁。
- q: 用户不构建配方，怎样保留 Salesforce 报表的历史？
  a: 用 Analytics 中的报表趋势化选项。它按计划运行报表，把每次结果追加到数据集。简单，但对数据的控制很少。
- q: CRM Analytics 能把数据发送到其他系统吗？
  a: 能。配方可以把结果写到 Snowflake 或 Amazon S3 等输出连接，而不仅写到数据集。
links:
- title: Trailhead：把外部数据提取到 CRM Analytics
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
数据可以通过几条路径到达数据集：

- **数据同步**把 Salesforce 对象或其他云的表复制到暂存区。那里每个对象保持独立。之后配方或数据流把它们合成数据集。
- **报表趋势化**按每天、每周或每月运行现有的 Salesforce 报表并保存每次结果。它需要单独的权限。
- **CSV 上传**是手动的一次性加载。
- **ETL 工具和 API** 把您在别处管理的系统的数据直接推送进数据集。

反方向也可以。输出连接让您把准备好的数据发送到 Snowflake 或 Amazon S3 等地方。

同步是您用得最多的途径。它可以经常运行，增量同步只取变化部分。如果您本来就靠报表工作，趋势化报表很方便，但控制力小。

记住顺序：先同步，再运行配方或数据流。如果配方在同步完成前运行，新数据集就是用旧记录构建的。
