---
title: 如何选择数据集的根对象
nav: 根对象
description: 根对象决定 CRM Analytics 数据集中一行代表什么。从最细的对象开始，向上查找它的父级。
lang: zh
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: "/zh/technical-terms/how-to-choose-the-root-object/"
video: gIba679YfL0
start: 33.3
end: 137.8
moments:
- at: 33
  label: 这个数据集讲什么？
- at: 57
  label: 带上查找字段
- at: 98
  label: 根对象决定数据粒度
- at: 124
  label: 当您找不到某个对象时
questions:
- q: 数据集的粒度是什么意思？
  a: 就是一行代表什么，例如一个商机或一条产品行。根对象决定它，每个计数和求和都依赖它。
- q: 您从 Account 开始创建数据集，却无法添加 Opportunity。哪里出了问题？
  a: 起点太高了。关系是从子级向父级追踪的，所以应从 Opportunity 开始，再带入客户字段。
---
创建数据集之前，先补完一句话：“这个数据集的一行是一个……”。句末的那个词就是您的根对象。

如果业务问题关于商机，根就是 Opportunity。如果关于卖了什么，根就是商机产品。从根向上查找父级，添加它们的字段，例如客户名称、行业和负责人。

这决定了**数据粒度**，也就是明细级别。以后很难改，因为基于数据集构建的每个图表都依赖它。

一个有用的信号：您从 Account 开始，在列表里找不到 Opportunity。列表只显示所选对象的父级。您起点太高了，请返回，从更低层的对象开始。

现在就添加您预计会用到的查找字段。以后可以在配方或数据流中加字段，但做仪表板的人不一定有访问权限。
