---
title: 重命名和克隆仪表板页面
nav: 重命名和克隆页面
description: 重命名仪表板的第一个页面，连同所有组件原位克隆，再从其中一个副本删除表格，得到摘要页和明细页。
lang: zh
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/zh/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 93
end: 218
moments:
- at: 93
  label: 改动前的仪表板
- at: 120
  label: 把页面改名为 Summary
- at: 134
  label: 克隆为 Details
- at: 160
  label: 删除表格并添加链接
- at: 187
  label: 在按钮上放一个图标
questions:
- q: 为什么要克隆页面，而不是添加一个空白页？
  a: 克隆会让每个组件保持在相同位置。用户在两页之间切换时，只有您改动的部分看起来在动。
- q: 您需要在多个仪表板页面上使用同一个筛选器。怎么做？
  a: 在每一页都放上筛选器组件，让这些副本使用同一个查询。这样用户换页时，选择保持不变。
---
起点是一个页面：顶部两个组件，中间一个值表格，下面一个图表。目标是做出一个不带表格的摘要页和一个带表格的明细页。

1. 打开页面标签上的菜单（它一开始叫 Untitled），改名为 **Summary**。
2. 再次打开菜单，选择克隆页面。副本在相同位置有相同的组件。
3. 把副本改名为 **Details**。
4. 回到 **Summary**，选中值表格并删除。
5. 拖入一个 **Link** 组件，把其他组件上移填补空白。
6. 写上按钮文字，例如“Show Details”。粘贴一个表情符号就可以当图标。

先克隆，再删除。如果第二页从零开始搭，位置上的细微差别会让用户切换页面时屏幕跳动。

删除表格前，确认您在哪个标签页上。在那一刻，两页看起来一模一样。
