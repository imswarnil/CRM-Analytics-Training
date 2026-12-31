---
title: Привязка значения и подписи опорной линии
description: Привязка по result для значения линии и по selection с текстом по умолчанию для подписи, затем соедините их и округлите число.
lang: ru
section: bindings
number: 18
slug: how-to-make-a-dynamic-reference-line
nav: Привязать значение и подпись
icon: ruler
permalink: "/ru/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1489
end: 1851
moments:
- at: 1489
  label: Привяжите значение
- at: 1562
  label: Проверьте ID и имя поля
- at: 1611
  label: Подпись из выбранной отрасли
- at: 1675
  label: Текст, когда ничего не выбрано
- at: 1727
  label: Две привязки в одной подписи
- at: 1802
  label: Округлите число
questions:
- q: Может ли в одном текстовом свойстве быть две привязки?
  a: Да. Пишите обычный текст и ставьте каждую привязку в свои двойные фигурные скобки. Итоговый текст их соединит.
- q: Где округлять число, которое привязка показывает в тексте?
  a: В исходном запросе, например через round в SAQL. Привязка передаёт значение как есть.
snippets:
- title: Опорная линия, следующая за дашбордом
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Округление в скрытом запросе
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Настройка опорной линии и подписи
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
У линии есть значение и подпись, и привязать можно оба.

**Значение.** Возьмите `avg_Amount` из скрытого запроса через `.result`. Теперь линия двигается, когда кто-то выбирает штат.

**Подпись.** Возьмите отрасль из диаграммы, по которой кликают, через `.selection`. Когда ничего не выбрано, `coalesce` пишет "All industries".

**Оба вместе.** Подпись - обычный текст, поэтому может держать две привязки со словом между ними: отрасль, "average" и сумму.

Если у числа много знаков после запятой, округлите в скрытом запросе. Им не пользуется ни один другой виджет, поэтому изменение безопасно.

Два имени вызывают здесь большинство ошибок. ID запроса часто кончается на `_1`, которое вы не вводили. А показатель - `avg_Amount`, а не подпись, видимая на диаграмме.

Если после изменения подписи нет, диаграмме может не хватать места. Увеличьте виджет, прежде чем искать ошибку.
