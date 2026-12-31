---
title: "Analytics Security User: зачем он нужен"
description: "Security User отвечает за предпросмотр рецептов и читает поля пользователей для предикатов безопасности, определяющих, кто какие строки видит. Не удаляйте его."
lang: ru
section: crm-analytics-setup
number: 4
slug: security-user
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
---
