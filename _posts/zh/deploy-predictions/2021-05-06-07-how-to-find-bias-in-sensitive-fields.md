---
title: 标记敏感字段以发现模型中的偏见
nav: 检查偏见
description: 邮政编码可能代替您不能使用的东西，例如族裔。把字段标为敏感，看哪些其他字段充当它的代理。
lang: zh
section: deploy-predictions
number: 7
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: "/zh/deploy-predictions/how-to-find-bias-in-sensitive-fields/"
video: yS1hQtdjGr4
start: 1443.8
end: 1544.6
moments:
- at: 1443
  label: 偏见需要做决定
- at: 1454
  label: 把字段标为敏感
- at: 1467
  label: 洞察旁的盾牌
- at: 1480
  label: 充当替身的字段
- at: 1504
  label: 清理旧版本
questions:
- q: 什么是代理变量？
  a: 看起来无害、却携带与敏感字段几乎相同信息的字段。例如邮政编码能透露很多收入或族裔信息。
- q: 工具把某字段标为敏感字段的代理。必须删吗？
  a: 不一定。看关联有多强、字段是否需要，以及法务或伦理团队的意见。对涉及人的决定（如贷款），有疑问就删。
---
有些字段绝不能决定一个人的遭遇：年龄、性别、族裔。去掉它们是第一步，但不总够。

想想审批贷款的银行。模型没有族裔字段，但有邮政编码。在有些城市邮政编码说的几乎是同一件事。模型可能不公平对待人而没人发现。这种字段叫代理。

Einstein Discovery 能帮您查找：

1. 打开设置，点击敏感字段。
2. 打开偏见检查。
3. 再次运行模型。

现在盾牌标记使用该字段的洞察。工具还会警告行为类似的其他字段。

工具只展示风险。由人决定字段是否保留，最好写下理由。

检查后删掉不需要的版本。然后部署正确的那个。
