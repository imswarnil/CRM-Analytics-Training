---
title: 给仪表板组件添加帮助视频链接
description: 用组件的 onboarding 设置添加帮助链接或 YouTube 视频。用户从组件菜单的 Learn 打开。要使用嵌入地址。
lang: zh
section: share-dashboards
number: 9
slug: how-to-add-a-help-video
nav: 学习链接
icon: graduation-cap
permalink: "/zh/share-dashboards/how-to-add-a-help-video/"
video: O3VOuWrCsIY
start: 1225.9
end: 1416.2
moments:
- at: 1225
  label: 仪表板内的帮助
- at: 1263
  label: 添加标题和地址
- at: 1287
  label: 用户看到什么
- at: 1324
  label: 普通 YouTube 链接为什么不行
- at: 1366
  label: 复制嵌入地址
questions:
- q: 用户老问某个数字怎么算的。如何在仪表板内解释？
  a: 在组件的 onboarding 设置中添加学习链接，打开一个关于计算方法的简短视频或页面。它就在数字旁边，没人需要去找文档。
- q: 仪表板里的 YouTube 链接显示一个空白框。为什么？
  a: 普通的观看页面不允许嵌在另一个网站里。请用 Share 再到 Embed 中的嵌入地址。
snippets:
- title: 在组件中可用的 YouTube 地址
  lang: text
  code: |
    Does not work: https://www.youtube.com/watch?v=VIDEO_ID
    Works:         https://www.youtube.com/embed/VIDEO_ID
---
新用户常常不知道某个图表是什么意思、数字怎么算出来的。您可以把答案挂在组件本身上。

1. 编辑仪表板，选中组件。
2. 在组件属性中打开 **Onboarding**。
3. 输入标题，例如 How we count open deals。
4. 粘贴视频或帮助页面的地址，然后保存。

在查看模式下，组件菜单现在有 **Learn**。它列出仪表板的帮助条目，点击即打开视频。

有个问题几乎人人都会遇到：普通的 YouTube 地址在这里不起作用。您需要嵌入地址。在 YouTube 上按 **Share**，再按 **Embed**，只复制 `src` 后面引号之间的地址。不要粘贴整段代码。

每个视频保持简短，只讲一个图表。这样您就不用反复回答同一个问题。
