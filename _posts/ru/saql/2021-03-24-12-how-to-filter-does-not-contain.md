---
title: 'Фильтр SAQL: не содержит'
description: В видео в меню фильтра есть contains, но нет обратного. Задайте contains, откройте SAQL и поставьте восклицательный знак перед условием.
lang: ru
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Не содержит
icon: ban
permalink: "/ru/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: Фильтр, которого нет
- at: 575
  label: Начните с contains
- at: 601
  label: Переверните в SAQL
- at: 627
  label: Фильтры по null для показателей
questions:
- q: Как в SAQL исключить все стадии, содержащие "Closed"?
  a: 'Поставьте восклицательный знак перед условием в скобках: !(''StageName'' matches "Closed").'
- q: Чувствителен ли оператор matches к регистру?
  a: Нет. Он находит текст в любом месте значения независимо от регистра. Подстановочные знаки и поиск одного символа он не поддерживает.
snippets:
- title: Всё, кроме совпадений
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'Руководство по SAQL: операторы сравнения'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
Вам нужны все отрасли, кроме тех, где в названии есть "en". В меню фильтра в видео есть равно, не равно и contains. "Не содержит" там нет.

Большую часть работы пусть сделает меню:

1. Добавьте фильтр по отрасли с **contains** и своим текстом.
2. Сначала посмотрите на результат. Должно быть видно только то, что хотите убрать, здесь Energy и Engineering.
3. Переключитесь в режим SAQL. Фильтр использует слово `matches`.
4. Возьмите условие в скобки и поставьте перед ними восклицательный знак.
5. Выполните запрос и вернитесь к диаграмме.

Шаг 2 стоит потраченного времени. Короткие тексты совпадают с большим, чем ожидаешь. "en" есть и в "Entertainment", и в "Government". Перевернув фильтр не глядя, вы уберёте строки, пропажу которых заметят только позже.

Для чисел SAQL не нужен. В меню фильтра уже есть "is null" и "is not null".
