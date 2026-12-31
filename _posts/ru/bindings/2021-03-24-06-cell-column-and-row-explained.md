---
title: cell, column и row в привязках
description: Что возвращают cell, column и row в привязке CRM Analytics на примере таблицы с тремя выбранными строками и какие строки и поля берёт каждая.
lang: ru
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column и row
icon: table-properties
permalink: "/ru/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: Таблица с тремя выбранными строками
- at: 1538
  label: Что возвращает cell
- at: 1570
  label: Что возвращает column
- at: 1597
  label: Что возвращает row
- at: 1648
  label: cell с asObject
questions:
- q: Что вернёт row(Table_1.selection, [], [])?
  a: Все выбранные строки со всеми колонками, списком списков. Пустой список индексов значит все строки.
- q: Что означает 0 в cell(Table_1.selection, 0, "AccountId")?
  a: Первую выбранную строку. Счёт начинается с нуля, поэтому 2 - это третья выбранная строка.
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
Функция выбора решает, что вы берёте из запроса. Представьте таблицу, где выбраны три строки.

- `cell` возвращает одно значение. Вы задаёте номер строки и поле. Номера строк начинаются с 0.
- `column` возвращает значения одного поля из всех выбранных строк списком.
- `row` возвращает строки целиком. Можно указать номера строк и поля. Пустой список значит все.

`row` возвращает список, содержащий списки, даже когда вы берёте одно поле. Некоторые места в JSON такую форму не принимают, и виджет показывает ошибку.

В конце вы добавляете функцию, задающую форму, например `asString()` для ячейки или `asObject()` для списка. В старых ответах можно встретить `cell` с `asObject()`. Здесь результат тот же, что у `cell` с `asString()`.

Хороший способ учиться - выбрать несколько строк в таблице и сравнить вывод всех трёх функций.
