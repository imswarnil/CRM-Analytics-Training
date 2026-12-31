---
title: "创建受限的 Analytics 权限集"
description: "创建一个权限集，让用户可以使用、创建和下载仪表板，但不能改动数据流或连接，然后分配给用户。"
lang: zh
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "受限的权限集"
icon: user-plus
permalink: /zh/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "新建权限集"
  - at: 551
    label: "选择系统权限"
  - at: 596
    label: "分配给用户"
questions:
  - q: "仪表板构建者需要哪些权限？"
    a: "需要 Use Analytics、创建和编辑仪表板，以及创建应用程序的权限。只有在他们也负责准备数据时，才添加编辑配方和数据流的权限。"
  - q: "为什么要自己创建权限集，而不用标准权限集？"
    a: "标准权限集给的权限可能过多，也可能不够。自己创建的权限集只包含角色所需的权限，也便于审查。"
---
Salesforce 提供一个默认的管理员权限集和一个默认的用户权限集。前者往往给得太多，后者又太少，所以要自己做一个介于两者之间的。

1. 在“设置”中搜索 Permission Sets，选择 New。
2. 起一个能说明用途的名称，例如“受限的 CRM Analytics 访问权限”。
3. 打开 **System Permissions**，选择 Edit。
4. 勾选角色需要的权限。示例中包括使用 Analytics、创建应用程序、创建仪表板和下载。
5. 不需要的就不勾选，这里是编辑数据流和添加连接。
6. 保存，然后把权限集分配给用户。

这些用户仍然需要权限集许可证。如果他们已经是 Salesforce 用户，那么在“设置”中只需添加许可证和这个权限集。

正式分配之前先测试。以测试用户身份登录，两方面都试一试：应该能用的，以及应该被禁止的。管理员如果用自己的账号测试，会发现一切正常，结果什么问题也查不出来。
