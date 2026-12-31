---
title: 数据流、XMD、仪表板 JSON 和 SAQL 详解
nav: 要知道的四个术语
description: 用大白话解释四个技术词：数据流和配方准备数据，XMD 设定字段外观，JSON 描述仪表板，SAQL 是查询语言。
lang: zh
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/zh/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: 每个图表都是一组指令
- at: 251
  label: 数据流和配方
- at: 266
  label: XMD：标签、格式和颜色
- at: 292
  label: 仪表板 JSON
- at: 306
  label: SAQL
questions:
- q: CRM Analytics 中的 XMD 是什么？
  a: 扩展元数据：一个附在数据集上的 JSON 文件，保存字段标签、数字格式、颜色和操作。它改变数据的外观，不改变数据。
- q: 什么是 SAQL？一定要会吗？
  a: 它是透镜和仪表板背后的查询语言。构建器会帮您写，只有构建器做不出的查询才需要它。
snippets:
- title: 一个简单的 SAQL 查询：按阶段统计金额
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: Salesforce Developers：仪表板 JSON 概述
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: Salesforce Developers：XMD 文件结构
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
图表是一组指令的结果：用什么数据、什么筛选、什么分组、什么度量、什么图表类型、什么颜色。这些技术术语就是存放这些指令的地方的名称。

- **数据流和配方**把数据从来源搬进数据集，并在途中加工。
- **XMD**（扩展元数据）属于数据集。它保存标签、数字格式、颜色和操作。把它想成油漆：改变外观，从不改变值。
- **仪表板 JSON** 是用文本写出的仪表板。它列出每个查询和组件，以及它们如何相互影响。
- **SAQL** 是查询语言。您点出一个图表，CRM Analytics 就替您写 SAQL。只有点击做不到时才自己写。

前两个在数据层，后两个在仪表板上。

起步阶段，知道同事说的是哪一个就够了。
