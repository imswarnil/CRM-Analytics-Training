---
title: 'columnMap: почему ломается динамическая диаграмма'
description: Диаграмма помнит свои поля в columnMap. Очистите его в виджете и в запросе до привязки группировки, иначе диаграмма ищет старые поля.
lang: ru
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: Очистите column map
icon: table-2
permalink: "/ru/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: Какой запрос менять
- at: 422
  label: Column map в запросе
- at: 460
  label: Найдите виджет, использующий запрос
- at: 496
  label: Column map в виджете
- at: 508
  label: Почему в двух местах
questions:
- q: Что такое columnMap в JSON дашборда?
  a: 'Он говорит диаграмме, какое поле в какую часть идёт: столбцы, ось или trellis. Конструктор пишет его, когда вы строите диаграмму.'
- q: Можно ли поставить привязку в columnMap?
  a: Нет, привязка там не поддерживается. Уберите map, чтобы диаграмма сама определила колонки по новому результату запроса.
snippets:
- title: 'В видео: без map'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'В руководстве Salesforce: пустой список columns'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Interactions группировки
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Диаграмма хранит маленькую карту своих полей: это на оси, то - столбцом. Она называется `columnMap`. Если привязка меняет группировку, карта всё ещё называет старое поле, и диаграмма не работает.

Карту нельзя привязать, поэтому её очищают, только у диаграммы, которая будет меняться:

1. Откройте JSON и найдите свой запрос в steps.
2. Прокрутите до его `columnMap`, сверните, удалите содержимое и напишите `null`.
3. Поищите ID запроса, чтобы найти использующий его виджет.
4. Сделайте там то же самое.

Важно место в виджете. У запроса есть копия, потому что конструктор берёт её, когда запрос снова перетаскивают на страницу. Очистите обе, и проблема не вернётся.

Руководство Salesforce показывает второй способ для виджета: заменить `columnMap` пустым списком `columns`. В обоих случаях диаграмма сама заново сопоставит поля.
