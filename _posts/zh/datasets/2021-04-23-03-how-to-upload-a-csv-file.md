---
title: 上传 CSV 文件
nav: 上传 CSV 文件
description: 几次点击把 CSV 文件变成数据集，纠正本应是文本的数字，并了解如何自动化重复上传。
lang: zh
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/zh/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: 示例文件
- at: 454
  label: 开始上传
- at: 496
  label: 架构文件
- at: 523
  label: 把度量改为维度
- at: 625
  label: 自动化重复上传
questions:
- q: 您上传 CSV，邮政编码变成了度量。怎么办？
  a: 完成上传前在预览界面把该字段改为维度。作为数字它可能丢掉前导零，而且把邮政编码相加毫无意义。
- q: CSV 上传中的元数据文件是做什么的？
  a: 它是一个描述每列的 JSON 文件：名称、类型、日期格式，以及一个字段中多个值等选项。当上传界面没有您需要的设置时编辑它。
- q: 如何自动化每天的 CSV 加载？
  a: 使用 ETL 工具，或调用 External Data API 的脚本。GitHub 上的开源工具 Dataset Utils 也能加载文件，但没有官方支持。
snippets:
- title: 在元数据文件中把某列标记为多值
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: GitHub：Analytics Cloud Dataset Utils
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
CSV 上传是带入外部数据的最快方式，例如从财务系统导出的发票金额。

1. 在 Analytics Studio 中选择 **Create**，然后 **Dataset**，再选 **CSV File**。
2. 选文件，给数据集命名，选择存放它的应用程序。
3. 检查预览。每一列是维度、度量或日期。
4. 纠正猜错的地方，然后上传。

第 3 步是人们最容易匆忙跳过的。邮政编码看起来像数字，所以可能被当成度量。您要按它分组，而不是相加，所以改为维度。

有些设置界面上没有，例如一列包含多个值。这种情况下载架构文件，编辑后与数据一起重新上传。

上传只发生一次。背后没有配方或数据流，所以没有东西刷新它。如果文件每天都来，请自动化加载。Dataset Utils 能做，但没有官方支持。
