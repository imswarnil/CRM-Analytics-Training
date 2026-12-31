---
title: С начала года против той же даты прошлого года в SAQL
description: Сравните этот год по сегодня с теми же днями прошлого года. Пусть конструктор напишет оба фильтра дат, а в SAQL измените одну конечную дату.
lang: ru
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: Та же дата год назад
icon: calendar-check
permalink: "/ru/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: Вопрос, стоящий за фильтром
- at: 1136
  label: Два столбца в таблице сравнения
- at: 1165
  label: Этот год по сегодня
- at: 1181
  label: Клонируйте для прошлого года
- at: 1216
  label: Измените конечную дату в SAQL
questions:
- q: Почему сравнение с начала года со всем прошлым годом вводит в заблуждение?
  a: В прошлом году двенадцать месяцев, а в этом пока только часть. Продажи выглядят падающими, даже когда растут.
- q: Как записать в SAQL прошлый год по тот же день?
  a: Диапазоном от "1 year ago" до "current day - 1 year". Первая часть означает начало предыдущего календарного года.
snippets:
- title: Этот год по сегодня и те же дни прошлого года
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'Руководство по SAQL: фильтрация по времени'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"Опережаем ли мы прошлый год?" - честный вопрос, только если обе стороны охватывают одинаковое число дней. Фильтр даты может дать этот год по сегодня, но для той же части прошлого нужно одно небольшое изменение.

1. Начните с суммы по amount в таблице сравнения.
2. Отфильтруйте первый столбец по дате закрытия с текущего года по сегодня.
3. Клонируйте его и задайте в копии фильтр на прошлый год. Это только заготовка.
4. Дайте обоим столбцам понятные имена.
5. Откройте SAQL и посмотрите на второй диапазон дат. Он идёт от "1 year ago" до "1 year ago", то есть весь прошлый год.
6. Замените конец на `current day - 1 year` и выполните запрос.

Относительные даты сдвигаются сами, поэтому диаграмма и завтра будет верной.

В этих диапазонах "1 year ago" означает весь календарный год. С `current day - 1 year` получаете точный день.
