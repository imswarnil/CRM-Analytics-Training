---
title: 'Типы запросов: aggregateflex, saql, soql'
description: Тип запроса решает, как писать привязку. Научитесь узнавать aggregateflex, grain, saql, staticflex и soql в JSON дашборда.
lang: ru
section: bindings
number: 2
slug: query-types-explained
nav: Типы запросов
icon: layers
permalink: "/ru/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, компактная форма
- at: 444
  label: Grain, старая таблица значений
- at: 469
  label: Запросы SAQL
- at: 519
  label: Свои запросы со своими значениями
- at: 574
  label: Прямые запросы и Apex
- at: 674
  label: 'Пример: читаем вошедшего пользователя'
questions:
- q: Что такое запрос в compact form?
  a: Это запрос, хранящийся отдельными свойствами JSON, такими как measures, groups и filters. Он получается, когда вы строите диаграмму кликами, и обычный тип - aggregateflex.
- q: Когда использовать step Apex?
  a: Когда ни датасет, ни SOQL не дают данных, например нужно вызвать другой API или выполнить сложную логику. Нужен REST-класс Apex и разработчик, который его ведёт.
- q: Участвует ли step soql в фасетной фильтрации?
  a: Нет. Его результаты могут фильтровать другие запросы, но эту привязку нужно писать самому.
snippets:
- title: Тот же вопрос в compact form
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: И на SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
Прежде чем привязывать запрос, посмотрите на его тип в JSON. Тип говорит, какой формы должно быть значение.

- **aggregateflex** получается при построении кликами. Показатели, группировки и фильтры - отдельные свойства. Это называют compact form.
- **grain** - старый тип для таблиц отдельных строк. Встречается в старых дашбордах.
- **saql** хранит весь запрос одной строкой текста.
- **staticflex** - свой запрос. Значения вы вводите сами, часто для переключателя. Раньше назывался static step.
- **soql** читает объекты Salesforce напрямую, с доступом того, кто смотрит.
- **apex** вызывает ваш класс Apex.

Последний пример запрашивает у объекта User одну запись - вошедшего человека. Привязка может затем показать это имя.

Если скопировать привязку из компактного запроса в запрос SAQL, она часто не сработает, потому что один ждёт списки, а другой текст.
