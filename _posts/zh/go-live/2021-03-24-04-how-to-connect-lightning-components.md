---
title: 把仪表板连接到 Lightning 组件
nav: Lightning 事件
description: 有了 Analytics SDK，点击仪表板可以更新 Lightning 组件，组件也可以筛选同一页面上的仪表板。
lang: zh
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/zh/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: SDK 的用途
- at: 274
  label: 您需要的技能
- at: 286
  label: 别人能听到的点击
- at: 315
  label: 去哪里了解更多
questions:
- q: Lightning 组件如何给嵌入的仪表板设置筛选器？
  a: 它触发 wave:update 事件，带上 JSON 字符串形式的筛选器、仪表板的开发者名称和类型 "dashboard"。
- q: 对嵌入的仪表板，什么时候用 SDK 就大材小用了？
  a: 当您只需要按页面上的记录筛选时。Lightning App Builder 中的仪表板组件为此提供了筛选设置，不需要代码。
snippets:
- title: 在 Aura 组件中筛选嵌入的仪表板
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: Salesforce Developers：update 事件示例
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: Salesforce Developers：selectionChanged 事件示例
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
不写代码就能把仪表板放到 Lightning 页面上。Analytics SDK 用于下一步：当仪表板和页面上的其他组件需要互相响应时。

它通过事件工作，双向都可以：

- **从仪表板发出。** 用户选中一个条形。仪表板带着所选行发送 `wave:selectionChanged`，您的组件可以显示对应的记录。
- **发给仪表板。** 用户在您的组件中选一个值。组件发送 `wave:update`，仪表板自行筛选。

做这个需要一些 Salesforce 开发知识：组件、事件和 JavaScript。在仪表板构建之外掌握它很有价值，因为两边都懂的人很少。

当筛选器不起作用时，先检查名称。事件需要的是仪表板和数据集的开发者名称，而不是屏幕上看到的标签。名称错了通常不会有可见的报错。

写代码之前，先试试标准仪表板组件的筛选设置。很多记录页面用它就够了。
