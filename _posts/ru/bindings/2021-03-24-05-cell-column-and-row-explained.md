---
title: cell, column и row в привязках
description: Что возвращают cell, column и row в привязке CRM Analytics, когда нужны asString или asObject и почему список в списке ломает фильтр.
lang: ru
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column и row
icon: table-properties
permalink: "/ru/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString и asObject
- at: 1375
  label: Row - это список списков
- at: 1406
  label: Форма должна совпадать с заменяемой
- at: 1489
  label: Таблица с тремя выбранными строками
- at: 1528
  label: Что возвращает cell
- at: 1567
  label: Что возвращают column и row
questions:
- q: Когда использовать asObject, а когда asString?
  a: asObject - где запрос ждёт список или объект, например значение фильтра или показатель в compact form. asString - где ждёт текст, например цвет или подпись.
- q: Что вернёт row(Table_1.selection, [], [])?
  a: Все выбранные строки со всеми колонками, списком списков. Пустой список индексов значит все строки.
- q: Нужна ли в конце привязки функция сериализации?
  a: Да. Функция выбора берёт данные, а последняя функция придаёт им форму, которую ждёт свойство запроса или виджета.
snippets:
- title: В Table_1 выбраны три строки
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Функции выбора данных
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Работает ли привязка, решают два выбора: что вы берёте и в какой форме.

**Что берёте**

- `cell` возвращает одно значение.
- `column` возвращает значения одного поля списком.
- `row` с несколькими строками возвращает список, содержащий списки.

**В какой форме**

- `asString()` превращает данные в текст. Используйте, где в файле текст, например цвет.
- `asObject()` передаёт данные без изменения. Используйте, где в файле список, например groups или значения фильтра.

У запросов SAQL свой набор, например `asEquality`, `asGrouping`, `asRange` и `asProjection`.

Прежде чем заменять часть JSON, посмотрите, что там сейчас, и посчитайте квадратные скобки. У значения фильтра одна пара. Если привязка вернёт две, виджет покажет ошибку.

Хороший способ учиться - выбрать несколько строк в таблице и сравнить вывод всех трёх функций.
