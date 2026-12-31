---
title: XMD 实战：比较表与迁移
nav: 格式与迁移
description: 为什么 XMD 中的格式可能不作用于比较表，以及把数据集迁到另一个组织时，如何带上标签、颜色和格式。
lang: zh
section: xmd
number: 2
slug: when-to-use-xmd
icon: file-up
permalink: "/zh/xmd/when-to-use-xmd/"
video: JVyC97f0FKE
start: 61.9
end: 121.9
moments:
- at: 61
  label: 被忽略的格式
- at: 82
  label: 比较表优先
- at: 94
  label: 把文件带到新组织
- at: 106
  label: 查看发行说明
questions:
- q: 您在 XMD 中设置了百分比格式，但比较表显示的是别的样子。为什么？
  a: 比较表中的列有自己的格式，用的是那个格式。请在比较表中修改。
- q: 把数据集的资产部署到生产环境后，标签和颜色不见了。您怎么办？
  a: 下载源数据集的 XMD，上传到生产环境的数据集上，或者通过 API 设置。下一次数据流运行后再检查一遍。
- q: 为什么 Metadata API 可能返回一个空的 XMD 文件？
  a: 因为 XMD 是在界面中或通过 REST API 修改的。只有当文件上一次是用 Metadata API 部署的，检索才会返回内容。
links:
- title: Salesforce Developers：XMD 的打包注意事项
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
XMD 有两种情况会让人意外。

**不起作用的格式。** 您在比较表中添加了一个计算列，例如 `POP`，然后在 XMD 中为 `POP` 定义格式。表格没有变化。比较表中的列有自己的格式菜单，那里的选择优先。请在那里设置。XMD 用于应该在其他地方生效的格式。

**新组织里的数据集。** 数据行不会被部署。您在那里运行配方或数据流，数据集生成后可能没有您的标签和颜色。变更集可以帮忙，但要检查结果：

1. 从旧数据集的编辑页面下载 XMD。
2. 在新数据集的编辑页面上传它。
3. 打开一个图表，查看标签、颜色和数字格式。

两个数据集的字段名称必须一致。

不要把元数据检索当作备份。如果设置是在屏幕上做的，它返回的文件可能是空的。请自己保留一份副本。
