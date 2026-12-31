---
title: "Analytics Security User: зачем он нужен"
description: "Security User отвечает за предпросмотр рецептов и читает поля пользователей для предикатов безопасности, определяющих, кто какие строки видит. Не удаляйте его."
lang: ru
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Security User"
icon: lock
permalink: /ru/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Предпросмотр рецептов"
  - at: 265
    label: "Предикаты безопасности на уровне строк"
  - at: 294
    label: "Доступ к пользовательским полям объекта User"
questions:
  - q: "Что такое предикат безопасности?"
    a: "Фильтр датасета, который определяет, какие строки видит каждый пользователь. Например, 'OwnerId' == \"$User.Id\" показывает людям только те записи, которыми они владеют."
  - q: "В чём разница между Integration User и Security User?"
    a: "Integration User читает данные Salesforce для загрузки в CRM Analytics. Security User читает поля объекта User для предикатов безопасности."
snippets:
  - title: "Предикат безопасности: только мои записи"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Предикат безопасности: мои записи или записи моего региона"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: безопасность данных в CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User - второй служебный пользователь, которого создаёт Salesforce. В видео у него две задачи.

Первая - предпросмотр рецепта. Когда вы строите рецепт, на каждом шаге видны примеры строк, и Ziad объясняет, что их читает именно этот пользователь.

Вторая задача важнее: безопасность на уровне строк. **Предикат безопасности** - это фильтр датасета. Он сравнивает столбец данных с полем того, кто смотрит. Поэтому два человека открывают один дашборд, и один видит 1000 строк, а другой 2000.

Для сравнения CRM Analytics читает объект User от имени Security User. Стандартные поля пользователя работают сразу. Если в предикате есть пользовательское поле, например регион, сначала дайте Security User доступ на чтение этого поля.

Никогда не удаляйте этого пользователя. На вкладке «Фрагменты кода» есть два предиката для начала. Слева столбец датасета, справа поле пользователя.
