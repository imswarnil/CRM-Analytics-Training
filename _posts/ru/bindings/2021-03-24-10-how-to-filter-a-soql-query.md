---
title: Фильтр запроса SOQL привязкой
description: Передайте значения, выбранные в дашборде, в живой запрос SOQL. Функция join строит список в кавычках, нужный условию WHERE.
lang: ru
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: Фильтр запроса SOQL
icon: plug-zap
permalink: "/ru/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: Узнайте step SOQL
- at: 885
  label: Условие WHERE с привязкой
- at: 912
  label: Что возвращает функция column
- at: 928
  label: join добавляет кавычки и запятые
- at: 966
  label: Живые данные и датасет могут расходиться
questions:
- q: Почему column с asObject не работает внутри запроса SOQL?
  a: Запрос SOQL - это текст, и значениям нужны одинарные кавычки с запятыми между ними. Функция join строит такой текст из списка.
- q: Прямой запрос показывает меньше стадий, чем диаграмма на датасете рядом. Это баг?
  a: Не всегда. Прямой запрос читает живые записи, а датасет так же стар, как его последний запуск. С тех пор стадия могла измениться.
snippets:
- title: Запрос SOQL, следующий за выбором
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: Что делает join
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Функции преобразования данных
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Прямой запрос идёт сразу в Salesforce, поэтому его текст должен быть правильным SOQL. Список из привязки таким не является. Значениям нужны одинарные кавычки и запятые.

Эту работу делает `join`. Он берёт список и ставит между элементами токен. С токеном `','` три стадии становятся одним текстом с кавычками между ними. Первую и последнюю кавычку вы пишете сами, вокруг привязки.

1. `column` собирает имена выбранных стадий.
2. `join` ставит между ними токен.
3. `asString` записывает результат в запрос.

Если ничего не выбрано, у запроса нет полезного значения. Сделайте выбор в источнике обязательным или добавьте значение по умолчанию.

В примере выбраны три стадии, а возвращаются две. Датасет был старше живых записей. Скажите пользователям, какие диаграммы живые, иначе они сообщат об ошибке.

Есть и более новая функция `asSQLWhere`, которая может написать целое условие для SOQL.
