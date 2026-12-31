---
title: Показ скрытых полей через schema потока данных
description: Поля Roles и RolePath из узла flatten по умолчанию скрыты. Добавьте секцию schema в JSON потока, чтобы показать их, и сначала сохраните копию файла.
lang: ru
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema и копия JSON
icon: braces
permalink: "/ru/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten в приложении продаж
- at: 1238
  label: Почему Roles и RolePath скрыты
- at: 1276
  label: Что делает секция schema
- at: 1303
  label: Предпросмотр JSON
- at: 1325
  label: Сначала скачайте копию
questions:
- q: Вы развернули иерархию ролей, но не находите поле Roles в линзе. Почему?
  a: Flatten создаёт два выходных поля как системные, а интерфейс их скрывает. Задайте им isSystemField со значением false в секции schema и запустите поток снова.
- q: Что сделать перед изменением потока данных в production?
  a: Скачать его файл JSON. Если изменение что-то сломает, загрузите этот файл и вернётесь к рабочей версии.
snippets:
- title: Сделать поля flatten видимыми
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
В шаблонном приложении продаж есть рабочий узел flatten, поэтому откройте его поток и найдите "Flatten".

После запуска может показаться, что он не сработал, потому что Roles и RolePath не видны в линзе. Они там. Flatten помечает их как системные поля, а интерфейс такие скрывает. Правила безопасности всё равно могут их использовать.

Чтобы показать их, добавьте в узел секцию `schema`. Schema меняет то, как поле описано, например его название или скрыто ли оно. Данные она не меняет. Это та же идея, что и файл метаданных, который можно загрузить с CSV.

Эта часть есть в JSON, а не в обычном окне узла. Кнопки сверху позволяют посмотреть JSON, скачать и загрузить его.

Скачивайте его перед каждым изменением, даже небольшим. Это занимает несколько секунд и это самый быстрый путь назад, когда поток в production перестаёт работать.
