---
title: 用 append 构建活动数据集
description: Salesforce 把活动存在两个对象中：Task 和 Event。读取两者，给它们相同字段，append 成一个活动数据集。
lang: zh
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: 合并任务和事件
icon: list-plus
permalink: "/zh/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: 为什么活动需要两个对象
- at: 457
  label: 以销售应用为例
- at: 484
  label: 找到事件节点
- at: 512
  label: 任务，然后 append
- at: 546
  label: 需要的五个节点
questions:
- q: 如何构建包含全部 Salesforce 活动的数据集？
  a: 用两个 digest 节点读取 Task 和 Event，给各自添加匹配字段，append 起来并注册结果。添加一个类型字段以便仍能区分。
- q: 两个来源的列不同。append 之前怎么做？
  a: 让两者有相同的字段名和类型，缺的用固定值填上。在数据流中也可以允许 disjoint schema，缺失值留空。
snippets:
- title: append 两个来源
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: Salesforce Ben：数据流转换概览
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
“给我看所有活动”是最常见的需求之一，却没有单一的 Activity 对象可读。电话和待办在 Task 里。会议在 Event 里。您必须把它们合起来。

需要五个节点：

1. 读取 Event。
2. 读取 Task。
3. 给 Event 添加字段。
4. 给 Task 添加字段。
5. 把两者 append。

第 3、4 步才是真正的工作。两边应有同名的相同列。添加一个写着 "Task" 或 "Event" 的字段，否则以后分不开。append 之后可以查找负责人，或把结果连接到客户和商机。

不必自己发明。用模板创建 Sales Analytics 应用，打开它的数据流，搜索 "event"。节点连同全部字段都在，可以从 JSON 视图复制。即使没人使用这个应用本身，也值得做。
