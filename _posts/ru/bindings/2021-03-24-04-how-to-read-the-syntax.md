---
title: 'Синтаксис привязки: как его читать'
description: 'Читайте привязку CRM Analytics изнутри наружу: исходный запрос, selection или result, строка, колонка, значение по умолчанию и формат вывода.'
lang: ru
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: Читать привязку
icon: scan-eye
permalink: "/ru/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: Проследите значение и его формат
- at: 1039
  label: Две фигурные скобки отмечают привязку
- at: 1059
  label: cell, column или row
- at: 1128
  label: Selection или result
- at: 1194
  label: Значение по умолчанию при пустом выборе
- at: 1218
  label: Или сделайте выбор обязательным
questions:
- q: Чем привязка по selection отличается от привязки по result?
  a: Selection берёт то, по чему кликнул пользователь в запросе. Result берёт строки, которые вернул запрос, поэтому клик не нужен.
- q: Что значит 0 в cell(Stage_1.selection, 0, "StageName")?
  a: Это номер строки, счёт с нуля. Берётся первая выбранная строка.
- q: Как не дать привязке падать, когда ничего не выбрано?
  a: Задайте значение по умолчанию через coalesce или сделайте у исходного запроса single selection (required), чтобы значение было всегда.
snippets:
- title: Одно значение с умолчанием
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: То же место, selection или result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Синтаксис interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
Привязка стоит между двумя парами фигурных скобок. Она выглядит трудной, пока не читаешь изнутри наружу.

1. **Какой запрос?** Первое имя - ID исходного запроса, а не его подпись.
2. **Selection или result?** С `.selection` он ждёт клика. С `.result` берёт то, что вернул запрос, даже если тот не на виджете.
3. **Сколько?** `cell` даёт одно значение, `column` - значения поля, `row` - целые строки.
4. **Какая именно?** Число - это строка, счёт с нуля. Затем идёт имя поля.
5. **А если пусто?** `coalesce` даёт значение взамен.
6. **В каком виде?** Последняя часть, например `asString()`, оформляет вывод для места, куда он попадает.

Большинство ошибок в пунктах 1 и 6: подпись вместо ID или неверный вид.

Чтобы избежать пустых значений без лишнего кода, сделайте выбор в исходном запросе обязательным и одиночным.
