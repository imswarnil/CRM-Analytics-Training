---
title: Предыдущая стадия и изменение суммы
description: 'Постройте три поля computeRelative: предыдущую стадию, статус вверх или вниз и процент изменения суммы. Затем зарегистрируйте датасет и запустите.'
lang: ru
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: Прошлая стадия и изменение
icon: trending-up
permalink: "/ru/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: Предыдущая стадия из source field
- at: 1587
  label: Вверх, вниз или без изменений на SAQL
- at: 1613
  label: Добавьте значок-стрелку в текст
- at: 1662
  label: Процент изменения суммы
- at: 1715
  label: Зарегистрируйте датасет и запустите
questions:
- q: Когда в computeRelative использовать source field, а когда выражение SAQL?
  a: Source field - чтобы скопировать одно значение из другой строки. Выражение SAQL - когда сравниваете или считаете, например current(Amount) минус previous(Amount).
- q: Как записать процент изменения относительно предыдущей строки?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Задайте значение по умолчанию для первой строки, у которой нет предыдущей суммы."
snippets:
- title: Статус и процент изменения
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
Каждое поле в узле computeRelative бывает одного из двух типов.

**Source field.** Вы копируете значение как есть. Для предыдущей стадии выберите поле стадии, задайте смещение previous и значение по умолчанию "N/A".

**Выражение SAQL.** Вы сравниваете или считаете. Оборачивайте каждое поле в `current()` или `previous()`.

- Поле статуса - это `case`: больше прежнего - up, меньше - down, всё остальное - без изменений. В текст можно даже вставить символ стрелки.
- Поле процента берёт разницу, делит на старую сумму и умножает на 100. Задайте тип Numeric и выберите число знаков после запятой.

У первого снимка каждой сделки нет предыдущей суммы, поэтому задайте значение по умолчанию. Ноль удобен в диаграммах, но выглядит так же, как "без изменений".

Закончите узлом register, затем обновите, запустите и проверьте несколько строк вручную.
