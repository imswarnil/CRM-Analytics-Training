---
title: 克隆仪表板来测试改动
nav: 克隆仪表板
description: 用 Clone in New Tab 复制仪表板，用新名称保存并在上面试改动，同时大家继续使用原版。
lang: zh
section: dashboards
number: 15
slug: how-to-clone-a-dashboard
icon: copy
permalink: "/zh/dashboards/how-to-clone-a-dashboard/"
video: 947dd51bXE4
start: 844.7
end: 898.2
moments:
- at: 844
  label: 克隆选项在哪里
- at: 857
  label: 新标签页中的完整副本
- at: 870
  label: 用自己的名称保存
- at: 884
  label: 在副本中测试改动
questions:
- q: 如何修改大家每天都在用的仪表板？
  a: 克隆它，在副本中做改动并测试，然后在安静时段搬回原版。更好的做法是在沙盒中做再部署。
- q: 克隆仪表板也会复制数据集吗？
  a: 不会。副本使用相同的数据集。如果您改数据集上的标签或格式，两个仪表板都会显示变化。
---
在改别人依赖的仪表板之前，先做副本。

1. 在编辑模式下打开仪表板。
2. 打开更多选项菜单，选择 **Clone in New Tab**。
3. 第二个标签页打开，带着相同的页面、组件和查询。
4. 用独立名称保存。保存之前副本并不存在。

现在可以试验了。想法可行，就在原版中重做或替换原版。不行，删掉副本，谁也没察觉。

这里的副本还有另一个用途。它是后面链接的目标，所以请保留。

两个习惯有帮助。测试副本存到私有应用而不是共享应用，否则用户会打开错误版本。在标题里放日期或您的名字，因为很多组织里 "Copy of Opportunity Dashboard" 会出现五份。
