---
title: 'SAQL timeseries: прогноз на шесть месяцев'
description: Прогнозируйте показатель по его истории. Что значат length, seasonality и интервал прогноза и почему пропуски в датах - проблема.
lang: ru
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Прогноз
icon: chart-spline
permalink: "/ru/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: Прогноз в таблице сравнения или SAQL
- at: 1150
  label: Что делает функция
- at: 1178
  label: 'length: насколько далеко'
- at: 1192
  label: 'seasonality: повторяющийся узор'
- at: 1230
  label: Интервал прогноза
- at: 1267
  label: Скройте часть истории
questions:
- q: Что значит seasonality=12 для помесячных данных?
  a: Узор повторяется каждые двенадцать месяцев, то есть это годовой цикл. Для кварталов было бы 4. Ноль означает отсутствие сезонности.
- q: Что даёт интервал прогноза 95?
  a: Два дополнительных столбца, верхнюю и нижнюю границу вокруг прогноза. Широкая полоса говорит, что прогноз неуверенный.
- q: Сколько истории нужно сезонному прогнозу?
  a: Не меньше двух полных циклов. Для помесячных данных с годовым узором это 24 месяца.
snippets:
- title: Шесть месяцев вперёд с полосой 95%
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'Руководство по SAQL: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` изучает прошлые значения показателя и продолжает линию. Его можно настроить в таблице сравнения, поэтому писать вручную приходится редко. Всё же полезно знать настройки.

- **length**: на сколько периодов прогнозировать. Для помесячных данных 6 - это шесть месяцев.
- **seasonality**: за сколько периодов узор повторяется. Для помесячных данных с годовым узором это 12. Поставьте 0, если узора нет, или не указывайте, и функция выберет сама.
- **predictionInterval**: 80 или 95. Добавляет верхнюю и нижнюю границу.

В датах не должно быть пропусков. Если месяца не хватает, сначала добавьте его через `fill`.

Если текущий месяц не закончен, поставьте `ignoreLast` в true. Иначе половина месяца выглядит как резкое падение.

Функция использует всю историю. Чтобы показать только последние месяцы, фильтруйте после прогноза, а не до.

Для полного прогноза нужна лицензия CRM Analytics Growth или Plus. Без неё получите один период.
