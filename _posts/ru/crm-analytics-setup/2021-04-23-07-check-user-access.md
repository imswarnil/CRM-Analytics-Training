---
title: "Проверка доступа пользователя к CRM Analytics"
description: "Откройте пользователя в Setup и проверьте два списка: назначения лицензий наборов разрешений и назначения наборов разрешений. Нужны оба."
lang: ru
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Доступ пользователя"
icon: user-check
permalink: /ru/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Откройте пользователя в Setup"
  - at: 457
    label: "Проверьте лицензию"
  - at: 487
    label: "Проверьте набор разрешений"
questions:
  - q: "У пользователя есть лицензия, но он не видит дашборд. Что проверить?"
    a: "Сначала набор разрешений, потом открыт ли пользователю доступ к приложению, затем предикат безопасности датасета: он может скрывать все строки."
  - q: "Как выдать доступ сразу 200 пользователям?"
    a: "Откройте набор разрешений, выберите Manage Assignments и отметьте сразу много пользователей. Для более длинных списков загрузите назначения через Data Loader."
snippets:
  - title: "SOQL: какие лицензии есть у пользователя?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: какие наборы разрешений есть у пользователя?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
Когда кто-то говорит, что аналитика у него не работает, начните с его записи пользователя.

1. В Setup откройте Users и нажмите на имя человека.
2. Найдите **Permission Set License Assignments**. Там должна быть CRM Analytics Plus. У пользователя в видео есть ещё лицензия Sales Analytics: она даёт одно готовое приложение, а не весь продукт.
3. Найдите **Permission Set Assignments**. Там должен быть хотя бы один набор с разрешениями на аналитику.
4. Нажмите на набор, откройте System Permissions и прокрутите вниз, чтобы увидеть, какие разрешения отмечены. В стандартном наборе администратора отмечено большинство.

Чаще всего обнаруживается лицензия без набора разрешений. Одной лицензии мало.

Проверьте и обратную проблему. Стандартный набор администратора легко назначить, но он даёт очень широкие права. Если он у зрителя, замените его набором поменьше. Когда пользователей много, запросы на вкладке «Фрагменты кода» быстрее, чем клики.
