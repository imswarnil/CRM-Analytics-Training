---
title: "Data Manager 界面导览"
description: "了解作业、数据流、配方、数据集和已连接数据在 Data Manager 中的位置，以及如何添加 Salesforce 对象或外部连接。"
lang: zh
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Data Manager 导览"
icon: server-cog
permalink: /zh/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "作业、数据流和配方"
  - at: 1243
    label: "已连接的数据"
  - at: 1286
    label: "添加连接"
questions:
  - q: "今天早上有个数据集没有更新，您先看哪里？"
    a: "打开 Data Manager 中的作业监控，找到失败的同步、配方或数据流，查看错误信息，解决原因后重新运行。"
  - q: "如何把新的 Salesforce 字段添加到数据集？"
    a: "先确认 Integration User 可以读取该字段。把它加入已同步的对象，运行数据同步，然后在配方中添加该字段并运行配方。"
---
Data Manager 是处理数据层的地方，可以从 Analytics Studio 打开。主要区域有：

- **作业**：哪些已运行、哪些正在运行、哪些失败了。
- **数据流和配方**：构建数据集的指令。
- **数据集**：组织中的所有数据集，无论是由人还是由应用程序创建的。
- **已连接的数据**：通过同步导入的对象和表。
- **连接**：数据从哪里来，可以发送到哪里去。

要导入更多 Salesforce 数据，请打开本地连接，选择对象，然后在下一个界面选择字段。您也可以从配方开始，在那里添加对象。

要添加外部来源，请新建连接并选择连接器。连接器大多面向云系统。如果数据库在公司内网，请用 MuleSoft 或其他 ETL 产品把数据推送进来。推送的数据可以直接成为数据集，所以不要指望在“已连接的数据”中找到它。
