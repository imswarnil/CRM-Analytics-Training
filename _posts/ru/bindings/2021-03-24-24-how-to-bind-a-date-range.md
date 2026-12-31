---
title: 'asDateRange: привязка диапазона дат в SAQL'
description: Дайте свои варианты дат в переключателе и передайте начало и конец в запрос SAQL через asDateRange для диапазонов, которых нет в виджете даты.
lang: ru
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Диапазон дат
icon: calendar-clock
permalink: "/ru/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: Части даты в фильтре
- at: 1049
  label: Показать дату в текстовом виджете
- at: 1079
  label: Свой запрос с диапазонами дат
- at: 1107
  label: Ещё примеры для изучения
questions:
- q: Что нужно asDateRange на вход?
  a: Начало и конец в списке. Это могут быть относительные даты вроде текущего года и дня или фиксированные. Если один из них null, диапазон открыт с этой стороны.
- q: Что делает asDateRange, когда на входе null?
  a: Пишет условие, принимающее все даты, поэтому запрос не фильтруется.
snippets:
- title: Варианты с началом и концом
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: Фильтр в запросе SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Фильтры по диапазону дат
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
Виджет даты покрывает большинство задач. Иногда пользователям нужны несколько кнопок с вашими диапазонами, например "Этот год по сегодня" и "Следующие 30 дней".

Постройте это своим запросом и запросом SAQL:

1. В своём запросе дайте каждому варианту подпись и пару значений: начало и конец.
2. Покажите переключателем.
3. В запросе SAQL привяжите фильтр через `asDateRange`. Его аргумент - дата, записанная полями года, месяца и дня.

Диапазон включает первый и последний день. Оставьте одну сторону пустой (`null`) для "всё по сегодня".

Сначала проверьте, не место ли этой работе в данных. Если те же группы нужны на нескольких дашбордах, создайте поле в рецепте. Тогда остальное делает обычный фильтр, и привязку поддерживать не нужно.

Чтобы показать группу дат в текстовом виджете, используйте `cell` с полным именем поля, включая тильды, и `asString`.
