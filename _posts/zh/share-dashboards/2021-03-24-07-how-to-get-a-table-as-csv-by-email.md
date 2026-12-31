---
title: 通过邮件以 CSV 形式接收表格
description: 订阅仪表板表格，它的行会以 CSV 附件随定时邮件送达。需要额外的权限，并且有限制。
lang: zh
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: 邮件收表格
icon: file-spreadsheet
permalink: "/zh/share-dashboards/how-to-get-a-table-as-csv-by-email/"
video: O3VOuWrCsIY
start: 1000.4
end: 1143.8
moments:
- at: 1000
  label: 表格的处理方式不同
- at: 1037
  label: 额外权限
- at: 1076
  label: 邮件里的 CSV 文件
- at: 1100
  label: 文件大小和表格限制
questions:
- q: 用户能订阅图表但不能订阅表格。缺了什么？
  a: 表格会把真实数据发到组织外，所以需要比订阅权限更多的权限。请通过权限集添加 Download CRM Analytics Data 权限。
- q: 在允许表格订阅之前，您会提出什么风险？
  a: CSV 离开 Salesforce 后可以转发给任何人，应用共享不再能保护它。只给确实需要的人这个权限，并且不要在表格中放敏感字段。
---
表格和图表一样可以订阅，但结果不同。图表以图片形式送达。表格以邮件附带的 **CSV 文件**送达，数据就在里面。

因为数据行离开了组织，普通的订阅权限不够。如果表格上没有订阅选项：

1. 在 Setup 中专门为此创建一个小权限集。
2. 打开额外权限。
3. 分配给需要该文件的用户。
4. 让他们刷新后重新打开表格菜单。

视频展示的是一个以表格订阅命名的权限。Trailhead 现在把 **Download CRM Analytics Data** 列为您需要的权限。

这里有限制。视频说每个文件大约 3 MB，另外每个订阅中的表格数量也有上限。向团队承诺之前，请在 Salesforce Help 查看现在的数值。

如果有人每晚都要完整导出，请使用输出连接或其他集成方式。
