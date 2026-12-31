---
title: Микродиаграмма тренда с прогнозной линией
nav: Тренд с проекцией
description: Сделайте маленькую временную шкалу выигранных сделок по месяцам, оставьте только линию и отделите прошлое от будущего прогнозной линией.
lang: ru
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/ru/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: Маленькие диаграммы наверху
- at: 924
  label: Shift отодвигает другие виджеты
- at: 949
  label: Группировка по году и месяцу
- at: 974
  label: Оставьте только выигранные сделки
- at: 989
  label: Выберите диаграмму timeline
- at: 1018
  label: Уберите оси и заголовки
- at: 1042
  label: Добавьте прогнозную линию
questions:
- q: Рассчитывает ли прогнозная линия на timeline прогноз?
  a: Нет. Она лишь отмечает дату, с которой значения рисуются как будущие. Для расчёта прогноза используйте оператор timeseries в SAQL.
- q: Что должно быть на микродиаграмме?
  a: Один показатель и его направление. Уберите оси, легенды и сетку и дайте ссылку на дашборд с деталями.
snippets:
- title: Выигранные сделки по месяцам
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: timeseries в SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
Микродиаграмма - это маленькая картинка направления.

1. Перетащите диаграмму наверх страницы. Если место занято, удерживайте **Shift** при перетаскивании, и остальные виджеты отодвинутся.
2. Посчитайте строки и сгруппируйте по дате закрытия, по году и месяцу.
3. Отфильтруйте выигранные сделки.
4. Выберите диаграмму timeline. Она считает группировку настоящими датами, поэтому месяцы показаны правильно.
5. Нажмите Done. Затем уберите заголовки осей и всё на оси y.

**Прогнозная линия** (predictive line) находится в настройках оси x. Она берёт дату, по умолчанию сегодня, и рисует значения после неё иначе. Здесь ничего не вычисляется. Диаграмма лишь показывает, что поздние точки ещё не окончательны, например сделки с датой закрытия в будущем.

Если вы включили её и не видите изменений, дата вне ваших данных. В видео данные старые, поэтому дату сдвигают назад.
