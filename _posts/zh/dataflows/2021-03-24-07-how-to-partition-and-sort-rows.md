---
title: 在 computeRelative 中分区和排序行
description: 行未分组排序时 computeRelative 会给出错误答案。用 edgemart 加载 CSV 数据集，按商机分区并按日期排序。
lang: zh
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: 分区与排序顺序
icon: list-ordered
permalink: "/zh/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: 为什么行顺序重要
- at: 1332
  label: 创建单独的数据流
- at: 1343
  label: 用 edgemart 加载 CSV 数据集
- at: 1402
  label: 选择分区和排序
- at: 1443
  label: 在电子表格中看结果
questions:
- q: computeRelative 中的 partition by 和 order by 做什么？
  a: partition by 把同一对象的行放在一起，例如一个商机。order by 在组内排序，让“前一行”和“下一行”有明确含义。
- q: previous() 对分区的第一行返回什么？
  a: 没有更早的行，所以得到 null 或您设的默认值。它从不取其他分区的行。
snippets:
- title: 按商机分组，最早的行在前
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
在行排好序之前，“前一行”毫无意义。上传的文件按月排序，所以某商机上面那行属于另一个商机。添加字段前先解决这个问题。

1. 为本练习创建新数据流。
2. 添加 edgemart 节点，选 CSV 数据集。它不是在本数据流中构建的，所以需要加载。
3. 以该节点为来源添加 computeRelative 节点。
4. 把 **Partition by** 设为商机。
5. 把 **Order by** 设为快照日期，升序。

把它想成给电子表格排序。第一个商机的所有行聚在一起，最早的在顶部，然后是第二个商机的所有行。

每组第一行之前没有东西。给字段一个默认值如 "N/A"，免得空着。

我们的文件用商机名称。真实数据中请用记录 ID，因为两笔交易可能同名，会被混进一个组。
