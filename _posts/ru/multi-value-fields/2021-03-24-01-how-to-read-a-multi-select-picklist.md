---
title: Чтение поля multi-select picklist в датасет
nav: Списки с несколькими значениями
description: Отметьте multi-select picklist как multi-value и задайте разделитель, чтобы CRM Analytics считал каждый вариант, а не весь текст как одно значение.
lang: ru
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/ru/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: Откуда берутся такие поля
- at: 43
  label: Измените поле в потоке данных
- at: 77
  label: Задайте разделитель
questions:
- q: На диаграмме по multi-select picklist видны столбцы вроде "Email;Phone". Как это исправить?
  a: Сообщите CRM Analytics, что поле содержит несколько значений, и укажите разделитель - для picklist Salesforce это точка с запятой. Тогда каждый вариант станет отдельным значением.
- q: Почему сумма по диаграмме, сгруппированной по полю с несколькими значениями, может превышать общий итог?
  a: Запись с двумя вариантами считается по разу в каждом. Каждый столбец по отдельности верен, но складывать их нельзя.
snippets:
- title: Поле с несколькими значениями в узле digest потока данных
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: поля с несколькими значениями в SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Некоторые поля хранят в одной записи больше одного значения: multi-select picklist, список участников команды или столбец CSV с именами через запятую.

Без подсказки CRM Analytics читает такое поле как один длинный текст. "Customer;Partner" становится отдельным значением наряду с "Customer" и "Partner", и фильтр по Customer эту запись пропускает.

Исправление делается там, где читается объект, - в потоке данных:

1. Откройте узел digest объекта.
2. Перейдите к выбранным полям и измените нужное.
3. Отметьте его как multi-value.
4. Введите разделитель. Для multi-select picklist в Salesforce это точка с запятой.

Теперь запись с двумя вариантами находится по обоим. Если в одной записи "Customer", а в другой "Customer;Client", подсчёт по Customer даст два.

В простом конструкторе датасетов этой настройки нет, поэтому нужен редактор потоков данных. Проверьте разделитель на настоящей записи, потому что неверный не вызывает ошибки, и длинные тексты просто остаются.
