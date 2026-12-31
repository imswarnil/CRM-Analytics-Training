---
title: 'asEquality: привязка фильтра в запросе SAQL'
description: 'В SAQL asEquality пишет всё условие фильтра: поле, оператор и выбранные значения. Как он обрабатывает одно, много или ничего.'
lang: ru
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: Фильтр запроса SAQL
icon: funnel
permalink: "/ru/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: Запрос SAQL выглядит иначе
- at: 1210
  label: Как SAQL пишет фильтр
- at: 1238
  label: Имени поля в запросе нет
- at: 1256
  label: asEquality пишет условие
- at: 1288
  label: Похожие функции для групп и порядка
questions:
- q: Что возвращает asEquality для одного значения и для нескольких?
  a: Для одного пишет поле == значение. Для списка использует оператор in со всеми значениями.
- q: Что делает asEquality, когда ни одна строка не выбрана?
  a: Пишет условие, принимающее всё, поэтому запрос не фильтруется. Если строка выбрана, а её значение null, он фильтрует по is null.
- q: Какая функция привязывает group by в запросе SAQL?
  a: asGrouping. Пишет одно поле или несколько в скобках в том виде, какой нужен SAQL.
snippets:
- title: Фильтр по всем выбранным стадиям
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: Во что превращается фильтр
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Фильтрующие interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
В SAQL фильтр - это предложение: `filter q by` поле, оператор и значения. Это предложение должна написать привязка, поэтому `asObject` здесь не поможет.

`asEquality("StageName")` делает это за вас. Имя поля передаётся аргументом. Функция добавляет оператор и ставит значения в нужном виде. Поэтому вне привязки имени поля в запросе нет, и в первый раз это выглядит странно.

Что она напишет, зависит от данных:

- одно значение из `cell`: поле равно значению
- список из `column`: поле входит в список
- без выбора: условие, пропускающее все строки

У других частей SAQL есть такие же функции: `asGrouping`, `asOrder`, `asProjection`, `asRange` и `asDateRange`.

Аргумент - это поле в фильтруемом запросе. Оно может называться иначе, чем поле в исходном, поэтому при копировании привязки проверьте оба имени.
