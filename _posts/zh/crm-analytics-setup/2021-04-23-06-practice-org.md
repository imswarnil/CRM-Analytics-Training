---
title: "搭建 CRM Analytics 练习组织"
description: "创建练习组织，在无痕窗口中完成验证，然后在“设置”中打开入门页面，查看数据行数和实用链接。"
lang: zh
section: crm-analytics-setup
number: 6
slug: practice-org
nav: "练习组织实操"
icon: map
permalink: /zh/crm-analytics-setup/practice-org/
video: "0UrasqsdHXU"
start: 366
end: 442
moments:
  - at: 366
    label: "创建组织"
  - at: 395
    label: "在“设置”中搜索 Analytics"
  - at: 412
    label: "查看总行数"
questions:
  - q: "在哪里可以看到组织使用了多少行？"
    a: "在“设置”中的 Analytics Getting Started 页面。数据集中的行会计入许可证的上限。"
  - q: "组织快达到行数上限时，该怎么办？"
    a: "删除没人使用的数据集，在同步和配方中筛选行，清理旧的历史数据，并在不需要明细的地方对行进行分组汇总。"
links:
  - title: "注册 CRM Analytics Developer Edition 组织"
    url: https://trailhead.salesforce.com/promo/orgs/analytics-de
---
这一课实际演示练习组织。先从 CRM Analytics Developer Edition 页面创建一个。收到验证邮件后，复制链接，在无痕窗口中打开，这样可以避免大多数密码问题。

登录之后：

1. 打开“设置”，在左侧搜索框中输入“analytics”。
2. 查看 **Settings**，功能在这里开启和关闭。
3. 打开 **Getting Started**，它会显示组织中有多少行和多少个数据集。
4. 在同一页面向下滚动，可以找到帮助和新版本功能的链接。

请不时看一下总行数。每个数据集都会计入，忘记删除的测试副本也算在内。在练习组织中这没什么影响，但在公司的组织中，总行数会占用已购买的额度。

新的练习组织已经自带示例数据，不用加载任何数据就能开始探索。
