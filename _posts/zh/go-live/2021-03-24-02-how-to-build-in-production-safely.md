---
title: 在生产环境中构建并保留备份
nav: 在生产环境构建
description: 只要使用单独的应用程序和单独的数据作业，就可以在生产环境中构建 CRM Analytics 仪表板。也要保留 JSON 文件副本。
lang: zh
section: go-live
number: 2
slug: how-to-build-in-production-safely
icon: archive
permalink: "/zh/go-live/how-to-build-in-production-safely/"
video: "-_XMAbPTbW4"
start: 124.1
end: 209.6
moments:
- at: 124
  label: 在生产环境构建安全吗？
- at: 141
  label: 使用单独的应用程序
- at: 170
  label: 备份 JSON 文件
- at: 199
  label: 保留版本
questions:
- q: 可以直接在生产环境中开发 CRM Analytics 仪表板吗？
  a: 可以，只要公司规定允许。仪表板只读取数据，所以用私有应用程序和单独的配方，能让您的工作在完成前不影响用户。
- q: 怎么找回仪表板的旧版本？
  a: CRM Analytics 保留仪表板、透镜、配方和数据流的早期版本，每个最多 20 个。可以通过版本历史、REST API 或 Salesforce CLI 恢复。
links:
- title: Salesforce Developers：用 History API 备份和恢复
  url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
对 Apex 代码，答案永远是“在沙盒里构建”。分析不一样，因为仪表板读取数据但不改变数据。很多团队在生产环境构建，那里的数据真实而完整。

在两个条件下是安全的：

- 在**单独的应用程序**中工作，只有构建者能打开。
- 使用**单独的配方或数据流**，这样出错也不会破坏别人在用的数据集。

仪表板完成后，把它移到共享应用程序。如果公司有严格的发布规则，就用沙盒再部署。

**备份。** 录制视频时，建议是下载数据流文件，并把仪表板另存为新名称。如今 CRM Analytics 为每个仪表板、透镜、配方和数据流保留最多 20 个早期版本。这些历史会随资产一起删除，而且不包括数据集的 XMD。

所以老习惯仍然有用。做大改动之前下载 JSON，并保存在组织之外。
