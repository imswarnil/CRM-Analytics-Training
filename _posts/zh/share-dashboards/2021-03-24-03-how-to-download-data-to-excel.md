---
title: 把数据下载到 Excel 或 CSV
description: 把组件下载为图片、Excel 或 CSV 文件，用值表格取得所有列，并在不拖慢仪表板的前提下提高 100 行上限。
lang: zh
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: 下载数据
icon: download
permalink: "/zh/share-dashboards/how-to-download-data-to-excel/"
video: O3VOuWrCsIY
start: 330.3
end: 596.4
moments:
- at: 330
  label: 从一个组件导出图片、Excel 或 CSV
- at: 363
  label: 为什么图表只给两列
- at: 400
  label: 100 行上限以及如何提高
- at: 455
  label: 把大下载放到单独的仪表板
- at: 507
  label: 超过 10,000 行
- at: 588
  label: 您需要的权限
questions:
- q: 用户导出一个图表，只得到两列。您怎么解释？
  a: 导出的内容是查询返回的结果，所以按名称分组、带一个金额的图表只有两列。要拿到带所有字段的行级数据，请用值表格。
- q: 用户看不到下载数据的选项。您检查什么？
  a: 检查他们的权限集是否包含 Download CRM Analytics Data 权限。然后检查该组件上的组件操作是否被隐藏。
- q: 为什么不直接提高主仪表板表格的行数上限？
  a: 更大的查询会为每个打开仪表板的人运行。把导出表格放到单独的仪表板上，只有需要文件的人才需要等。
snippets:
- title: 提高了上限的行级查询
  lang: saql
  code: |
    q = load "Opportunities";
    q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
    q = order q by 'Amount' desc;
    q = limit q 10000;
---
打开组件菜单，选择 **Share**，可以只下载那个组件，格式为图片、Excel 文件或 CSV。

文件里是组件查询返回的内容。按商机名称分组的图表只给名称和金额，仅此而已。要完整明细，请从**值表格**下载，它显示不分组的行。

值表格默认返回 100 行，因为在仪表板上没人会往下滚那么远。在编辑器中可以把查询上限提高到 10,000。更高的上限可以在查询本身里设置，但那样您的浏览器得负责生成文件。表很宽时可能运行好几分钟然后失败。请先测试，或按部门、年份拆分导出。

不要把大型导出表格放在所有人都用的仪表板上，因为它会拖慢每次访问。单独做一个仪表板，起个类似 Download Data 的名字。

用户还需要下载数据的权限，通过权限集授予。
