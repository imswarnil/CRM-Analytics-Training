---
title: 在表格组件中显示图片
nav: 带照片的表格
description: 添加值表格，加入带图片 URL 的字段并显示为图片。适用于负责人照片或产品，并附列名技巧。
lang: zh
section: dashboards
number: 12
slug: how-to-show-images-in-a-table
icon: image
permalink: "/zh/dashboards/how-to-show-images-in-a-table/"
video: 947dd51bXE4
start: 374.3
end: 564.1
moments:
- at: 374
  label: 添加值表格
- at: 413
  label: 默认列和再加一列
- at: 454
  label: 让表格适应组件
- at: 479
  label: 把数据显示为图片
- at: 518
  label: 重命名照片列
- at: 531
  label: 在透镜中编辑数据集字段
questions:
- q: 如何在仪表板表格中显示产品图片？
  a: 把带图片 URL 的字段带入数据集，加到值表格，再把该列设为以图片显示数据。
- q: 您想为整个数据集改字段标签，但仪表板只让您复制 API 名称。为什么？
  a: 仪表板中的查询编辑器不编辑数据集字段。请在透镜中打开数据集，使用那里的 Fields 面板，并需要编辑数据集的权限。
---
值表格列出单条记录，让人们能核对图表背后的内容。

1. 创建名为 "Details" 的查询，切换为值表格。它以数据集设置的默认列开始。
2. 添加带负责人照片的字段。它保存的是网址，不是图片。
3. 按 Done，把表格组件拖到画布上，再把查询拖到它上面。
4. 在属性中设置间距，让数据适应组件，并选深色主题。
5. 打开列设置，选照片字段，选择把数据显示为图片。
6. 把列名从类似 `OwnerId.SmallPhotoUrl` 改为 "Photo"。

这对产品图片同样适用。

查询编辑器看起来像透镜，但不是。在透镜中 Fields 面板让您改数据集的标签和格式。在仪表板里，同一位置只能复制 API 名称。
