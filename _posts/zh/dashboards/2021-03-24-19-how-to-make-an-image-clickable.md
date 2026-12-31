---
title: 让仪表板上的图片可点击
nav: 可点击的徽标或图片
description: 图片上放一个隐形链接就像按钮。用容器背景来做，然后测试选择是否带到目标页面。
lang: zh
section: dashboards
number: 19
slug: how-to-make-an-image-clickable
icon: image-play
permalink: "/zh/dashboards/how-to-make-an-image-clickable/"
video: 947dd51bXE4
start: 1417.9
end: 1584.2
moments:
- at: 1417
  label: 当作链接用的图片
- at: 1430
  label: 把图片放进容器
- at: 1442
  label: 在上面放链接
- at: 1468
  label: 让链接隐形
- at: 1496
  label: 在预览中测试
- at: 1549
  label: 检查筛选是否带到
- at: 1562
  label: 回到初始视图
questions:
- q: 为什么把图片放进容器而不是图片组件？
  a: 组件通常不能在画布上重叠。容器可以有背景图片，同时里面还能放另一个组件，这里就是链接。
- q: 链接组件打不开任何东西。先检查什么？
  a: 是否真的选了目标仪表板。类型可能设为已保存的仪表板，而仪表板本身还是空的。
- q: 用户如何一次清除所有选择？
  a: 用 Return to Initial View 按钮。它把选择和筛选重置为仪表板保存时的状态。
links:
- title: Trailhead：让仪表板组件可交互
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
您想让徽标打开另一个仪表板。诀窍是在图片上放一个隐形链接。

1. 添加容器，把图片设为它的背景图。让图片适应高度。
2. 把链接组件放进容器，做得和图片一样大。
3. 在链接中选目标仪表板。
4. 把链接背景色设为自定义，把透明度拉到头。
5. 文字颜色也同样处理。

预览中只看到图片，但点击会打开仪表板。

测试每个链接。视频中有一个起初没反应，因为没选目标仪表板。修好后，所选商机在第二个仪表板上保持选中。

要清除点击重新开始，使用 **Return to Initial View**。

隐形链接有个弱点：没人知道它在那里。用在人们预期能点击的地方，例如徽标或图标。
