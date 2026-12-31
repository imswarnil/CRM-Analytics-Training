---
title: 仪表板 JSON：如何阅读
description: 打开 CRM Analytics 仪表板背后的 JSON，找到组件、查询、全局筛选器和已连接数据源，也就是放绑定的位置。
lang: zh
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: 仪表板 JSON
icon: braces
permalink: "/zh/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: 打开仪表板的 JSON
- at: 77
  label: 仪表板加载时发生什么
- at: 126
  label: 直达实时数据源的查询
- at: 230
  label: 浏览一个真实仪表板文件
- at: 283
  label: 步骤和组件
- at: 333
  label: 组件如何指向它的查询
questions:
- q: 图表显示错误数据时，在仪表板 JSON 中看哪里？
  a: 先找到组件并读它的 step 属性。然后在 steps 下找该名称，那里有查询、筛选器和类型。
- q: 步骤和组件有什么区别？
  a: 步骤是取数据的查询。组件是用户看到的东西，如图表或表格，它指向一个步骤。
- q: 如何在仪表板 JSON 中认出全局筛选器？
  a: 它在 state 节点层级的 filters 部分，而不在某个步骤的查询里。
snippets:
- title: 仪表板文件的组成部分
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: 仪表板 JSON 开发者指南
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
每个仪表板都以 JSON 文件存储。在编辑模式按 Ctrl+E（Mac 上 Cmd+E）打开。您需要该仪表板的编辑权限。

对绑定重要的部分：

- **steps**：查询。界面现在叫“query”，但文件中仍叫“step”。
- **widgets**：图表、表格、切换和文本，各有自己的设置。
- **filters**：仪表板的全局筛选器。
- **dataSourceLinks**：数据集之间的连接。
- **datasets**：每个在用数据集的名称和 ID。

组件不保存数据。它的 step 属性给出查询名称，该名称带您到 steps 下的正确位置。大多数改动从这个小搜索开始。

标签、数字格式和颜色也可能来自数据集的 XMD，所以别指望这个文件里什么都有。

改 JSON 前先保存仪表板。少一个逗号就足以弄坏它。
