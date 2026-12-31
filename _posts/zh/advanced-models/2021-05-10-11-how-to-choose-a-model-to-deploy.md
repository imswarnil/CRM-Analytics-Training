---
title: 如何选择部署哪个 Einstein Discovery 模型
nav: 选择部署哪个
description: 用 AUC、Gini、R²、MAE 和 RMSE 比较模型，再查列从哪来。更简单的模型常常更适合部署。
lang: zh
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: "/zh/advanced-models/how-to-choose-a-model-to-deploy/"
video: 1vYfxiqKStU
start: 303.1
end: 455.4
moments:
- at: 303
  label: 交叉验证标签中的 AUC
- at: 328
  label: 用 Gini 比较两个故事
- at: 356
  label: 数字预测的指标
- at: 394
  label: 这些列在 Salesforce 里吗？
- at: 433
  label: 从一个好模型开始
questions:
- q: MAE 和 RMSE 有何区别？
  a: 两者都以结果单位衡量典型误差，越低越好。RMSE 先把误差平方，所以几个大偏差对它的抬高远超 MAE。
- q: 两个模型质量几乎相同。如何选？
  a: 选列更少且在生产中易获取的那个。更易解释和维护，可出问题处更少。
- q: AUC 值为多少意味着模型只是在猜？
  a: 0.5。1.0 看似完美，但通常意味着某列含答案。
links:
- title: Einstein Discovery：我的模型到底有多好？
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 配方中的 Predict 节点
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
现在比较两个故事。对是/否结果，两者用同一度量，如 Gini 或 AUC。

加额外列之前 Gini 是 0.451。添加并清理后是 0.450。这些工作什么都没改变，所以部署第一个。

对数字结果看三个值：

- **R²**：越高越好
- **MAE**，误差平均大小：越低越好
- **RMSE**，对大误差惩罚更重：越低越好

然后问个实际问题：列从哪来？要给 Salesforce 记录打分，模型需要记录上有这些值。如果某列来自另一系统，得有人建立并维护引入它的方式。可能要几个月。另一条路是配方中的 Predict 节点，它给数据集行打分，所以可用外部数据。

不要等完美模型。现在就让好模型干活，有更好的数据时再替换。
