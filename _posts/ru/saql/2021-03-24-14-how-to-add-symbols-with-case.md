---
title: Символы в таблице с помощью case в SAQL
description: Выражением case поставьте стрелки или эмодзи рядом с числами в таблице значений, а coalesce обработает пустые значения перед сравнением.
lang: ru
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: Символы в таблице
icon: smile
permalink: "/ru/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: Таблица, которую легче просматривать
- at: 996
  label: coalesce и case
- at: 1020
  label: Постройте на таблице значений
- at: 1048
  label: Готовая таблица
questions:
- q: В каком выражении SAQL можно использовать case?
  a: В foreach. В filter, group и order нельзя. Сначала создайте поле через case, а потом используйте его в следующем выражении.
- q: Что возвращает case, когда ни одно условие не истинно и нет else?
  a: Null. Добавьте else, чтобы каждая строка получила значение.
snippets:
- title: Метка размера с символом
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'Руководство по SAQL: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
Длинную таблицу чисел трудно просматривать. Маленький символ рядом с числом сразу показывает, куда смотреть.

Картинки не нужны. SAQL может записать любой символ как текст, включая стрелки и эмодзи:

1. Создайте запрос и переключитесь на таблицу значений с нужными полями.
2. Откройте режим SAQL.
3. Добавьте поле с `case`. Каждое `when` проверяет условие, а `then` даёт символ.
4. Закончите через `else` и `end`.
5. Выполните запрос.

Пустые числа требуют внимания. Null нельзя сравнить, поэтому строка проваливается в `else`. Если пустая сумма должна считаться нулём, сначала оберните её в `coalesce`.

Добавьте к символу слово, например "High" или "Low". Один цвет не помогает тем, кто не различает красный и зелёный, а текст работает и в выгруженном файле.

Для простых цветов по порогу быстрее условное форматирование на виджете, и SAQL не нужен.
