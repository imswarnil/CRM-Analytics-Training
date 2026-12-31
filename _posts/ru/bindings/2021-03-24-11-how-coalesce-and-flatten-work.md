---
title: coalesce и flatten в привязках
description: Используйте coalesce для запасного результата запроса, когда ничего не выбрано, и flatten, чтобы превратить список списков из row в простой.
lang: ru
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce и flatten
icon: combine
permalink: "/ru/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce с result как запасным
- at: 1077
  label: Как заменяется пустая часть
- at: 1096
  label: flatten вместе с row
- at: 1133
  label: Тот же результат с column
questions:
- q: Может ли coalesce брать результат запроса значением по умолчанию?
  a: Да. Поставьте сначала selection, а вторым значение из .result. Тогда дашборд показывает осмысленную запись ещё до клика.
- q: Что будет, если применить flatten к простому списку?
  a: Будет ошибка. Функция принимает только список списков.
snippets:
- title: Выбор или первая строка результата
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: Убрать один уровень скобок
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Функции преобразования данных
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Две вспомогательные функции чинят значения, прежде чем они попадут в запрос.

**coalesce** возвращает первое непустое значение. Второе значение не обязано быть фиксированным текстом. В примере оно из того же запроса, но из `.result`, а не из `.selection`. До клика диаграмма показывает третью строку таблицы. После клика - строку, выбранную пользователем. Тем же приёмом можно показывать крупнейшего клиента при открытии страницы.

**flatten** убирает один уровень скобок. `row` возвращает список списков, который фильтр не принимает. После `flatten` это простой список, и фильтр работает.

Для одного поля `column` даёт такой простой список напрямую и читается легче. Приберегите `flatten` для случая, когда правда нужны значения из нескольких строк и колонок в одном списке.

Порядок важен: выбрать данные, починить, затем оформить через `asObject` или `asString`.
