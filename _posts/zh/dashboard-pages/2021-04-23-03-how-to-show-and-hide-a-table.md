---
title: 用仪表板页面显示和隐藏表格
nav: 显示和隐藏表格
description: 用 Show Details 和 Hide Details 按钮链接两个仪表板页面，让表格看起来能展开和收起。然后在预览中测试两个按钮。
lang: zh
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/zh/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: 为第二个按钮腾出位置
- at: 245
  label: 把 Details 链接回 Summary
- at: 258
  label: 在预览中测试两个按钮
- at: 300
  label: 让图片可以点击
questions:
- q: 不写代码，如何在仪表板上显示或隐藏组件？
  a: 做两个除了该组件外完全相同的页面，再用链接组件连接它们，链接目标选布局中的页面。
- q: 如何让仪表板上的图片打开另一个页面？
  a: 把图片设为容器的背景，在上面放一个透明的链接组件。用户点的是链接，看到的是图片。
snippets:
- title: 打开另一个页面的链接组件（仪表板 JSON）
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
links:
- title: Salesforce Developers：仪表板 JSON 示例
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
两个页面现在都有了。缺的是它们之间的通道。

1. 在 **Summary** 上选中链接组件，目标类型选 **Page in Layout**，再选 **Details**。
2. 打开 **Details**。保留表格，把组件下移，给按钮腾出空间。
3. 添加一个文字为“Hide Details”的链接组件，让它指向 **Summary**。
4. 预览仪表板，按一下两个按钮。

把两个按钮放在完全相同的位置。这样眼睛看到的是一个会改变文字的按钮，表格就像能展开和收起一样。

如果按钮没反应，先检查它的目标。新的链接组件没有设置页面，在第二页上很容易忘记。

同样的思路也适用于图片。给容器设置背景图片，在上面放一个透明链接，点击图片就能把用户带到您想要的地方。
