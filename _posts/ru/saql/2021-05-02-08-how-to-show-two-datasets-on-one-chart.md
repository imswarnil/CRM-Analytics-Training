---
title: Два датасета на одной диаграмме с SAQL cogroup
description: Сумма из сделок и число обращений на одной диаграмме. Загрузите оба датасета и сопоставьте их по году и месяцу через cogroup.
lang: ru
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: Два датасета, диаграмма
icon: blend
permalink: "/ru/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: Зачем одному запросу два датасета
- at: 1480
  label: Что делает cogroup
- at: 1537
  label: Оба датасета на дашборде
- at: 1578
  label: Сделки по месяцу закрытия
- at: 1628
  label: Обращения по месяцу закрытия
- at: 1669
  label: Замените текст новым запросом
questions:
- q: Что делает cogroup в SAQL?
  a: Группирует два или несколько потоков по общему полю и затем сопоставляет группы. В одном результате можно использовать показатели из всех.
- q: Чем cogroup отличается от join в базе данных?
  a: Join сопоставляет строку со строкой. Cogroup сначала группирует каждый поток, а потом сопоставляет группы, поэтому выводить можно только поля группировки и агрегаты.
- q: Должны ли поля в cogroup называться одинаково?
  a: Нет. У них должны совпадать тип данных и число полей, а имена могут различаться.
snippets:
- title: Суммы и обращения по месяцам
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'Руководство по SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Две диаграммы на одном дашборде могут использовать два датасета без кода. Одной диаграмме с показателями из обоих нужен SAQL.

В примере показаны сумма сделок и число обращений по каждому месяцу.

1. Сделайте запрос по сделкам с группировкой по дате закрытия, году и месяцу.
2. Сделайте запрос по обращениям с такой же группировкой. Оба датасета должны быть на дашборде, прежде чем запрос сможет использовать их вместе.
3. Откройте SAQL одного запроса и замените текст объединённой версией.
4. Выполните и выберите combo chart.

`cogroup` сначала группирует каждый датасет, затем сопоставляет группы. Можно показывать поля группировки и любые суммы или подсчёты. Поле, которого нет в группировке, больше недоступно.

Проверьте имена. Дата у сделок - `CloseDate`, а у обращений - `ClosedDate`. Одна буква решает, выполнится ли запрос. Имя датасета в `load` - это API-имя, а не название.
