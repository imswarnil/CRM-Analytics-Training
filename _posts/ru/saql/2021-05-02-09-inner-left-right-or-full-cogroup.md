---
title: 'SAQL cogroup: inner, left, right или full?'
description: В одних месяцах есть сделки, но нет обращений, в других наоборот. Выберите тип cogroup и используйте coalesce, чтобы ни один месяц не потерялся.
lang: ru
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right или full
icon: git-compare
permalink: "/ru/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: Сопоставление по году и месяцу
- at: 1754
  label: Пример с пропущенными месяцами
- at: 1793
  label: full сохраняет все месяцы
- at: 1824
  label: Решают даты, которые вы выводите
- at: 1884
  label: Запустите и возьмите combo chart
- at: 1946
  label: Двух диаграмм может хватить
questions:
- q: Что даёт cogroup без left, right или full?
  a: Внутренний (inner) cogroup. Остаются только группы, есть в обоих потоках, остальные отбрасываются.
- q: После full cogroup в некоторых строках нет месяца. Почему?
  a: Вы вывели месяц из одного потока, а эти группы есть только в другом. Через coalesce берите месяц из того потока, где он есть.
snippets:
- title: Сохранить все месяцы с обеих сторон
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'Руководство по SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
В двух датасетах редко одни и те же месяцы. Представьте сделки с января по апрель и обращения с марта по июнь. Слово после первого поля решает, что остаётся:

- ничего: только март и апрель, общие месяцы
- **left**: все месяцы первого датасета
- **right**: все месяцы второго датасета
- **full**: все шесть месяцев

Затем второй выбор, о котором забывают: какую дату вы показываете. В примере используется `full`, но месяц берётся только из сделок. Тогда у месяцев, где есть только обращения, нет своей даты. Если нужны все шесть на оси, берите месяц с любой стороны через `coalesce`.

Отсутствующая сумма - это null. Если честный ответ - ноль, используйте `coalesce` и там.

А нужна ли вообще одна диаграмма? Две диаграммы одна над другой рассказывают ту же историю, не требуют SAQL, и у каждой могут быть свои фильтры.
