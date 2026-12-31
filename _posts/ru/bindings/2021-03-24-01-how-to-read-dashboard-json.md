---
title: 'JSON дашборда: как его читать'
description: Откройте JSON дашборда CRM Analytics и найдите виджеты, запросы, глобальные фильтры и связанные источники данных - места для привязок.
lang: ru
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: JSON дашборда
icon: braces
permalink: "/ru/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: Откройте JSON дашборда
- at: 77
  label: Что происходит при загрузке дашборда
- at: 126
  label: Запросы к живому источнику
- at: 230
  label: Обзор настоящего файла дашборда
- at: 283
  label: Steps и widgets
- at: 333
  label: Как виджет называет свой запрос
questions:
- q: Где искать в JSON дашборда, когда диаграмма показывает не те данные?
  a: Сначала найдите виджет и прочитайте его свойство step. Затем найдите это имя в steps, где лежат запрос, фильтры и тип.
- q: В чём разница между step и widget?
  a: Step - это запрос, получающий данные. Widget - то, что видит пользователь, например диаграмма или таблица, и он ссылается на один step.
- q: Как узнать глобальный фильтр в JSON дашборда?
  a: Он в разделе filters на уровне узла state, а не внутри запроса одного step.
snippets:
- title: Части файла дашборда
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Руководство разработчика по Dashboard JSON
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Каждый дашборд хранится как JSON-файл. В режиме редактирования нажмите Ctrl+E, на Mac Cmd+E, чтобы открыть его. Нужен доступ на редактирование дашборда.

Для привязок важны эти части:

- **steps**: запросы. На экране теперь написано "query", а в файле по-прежнему "step".
- **widgets**: диаграммы, таблицы, переключатели и текст, каждый со своими настройками.
- **filters**: глобальные фильтры дашборда.
- **dataSourceLinks**: связи между датасетами.
- **datasets**: имя и ID каждого используемого датасета.

Виджет не хранит данных. Его свойство step даёт имя запроса, а это имя приводит в нужное место в steps. Большинство изменений начинается с этого маленького поиска.

Подписи, форматы чисел и цвета могут приходить и из XMD датасета, поэтому не ждите найти всё в этом файле.

Сохраните дашборд, прежде чем менять его JSON. Одной пропущенной запятой достаточно, чтобы сломать его.
