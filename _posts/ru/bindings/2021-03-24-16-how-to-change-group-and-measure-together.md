---
title: Одним переключателем менять группировку и показатель
description: Напишите привязку для группировок диаграммы, затем добавьте второе значение в свой запрос, чтобы один клик менял и показатель с count на sum.
lang: ru
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: Привязать группу и показатель
icon: chart-column
permalink: "/ru/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: Напишите привязку группировки
- at: 634
  label: Закройте скобки и проверьте
- at: 672
  label: Больше одного значения на вариант
- at: 698
  label: Показатель как значение
- at: 754
  label: Привяжите показатель
questions:
- q: Как одним переключателем менять и группировку, и показатель?
  a: 'Дайте каждому варианту в своём запросе два значения: одно с полем, другое с показателем. Привяжите groups к первому, а measures ко второму.'
- q: Как записать число строк в компактном показателе?
  a: Парой count и звёздочка. Сумма - это пара sum и API-имя поля.
snippets:
- title: Каждый вариант несёт поле и показатель
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: Запрос диаграммы с обеими привязками
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Interactions показателей
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Переключатель готов, column map очищен. Теперь соедините их.

**Группировка.** В запросе диаграммы замените содержимое `groups` привязкой, берущей колонку value из своего запроса. `column` с `asObject` возвращает список, поэтому он заменяет и квадратные скобки.

**Показатель.** Вариант может нести больше одного значения. Добавьте в JSON каждому варианту второй ключ, например `measure`, и сохраните в нём пару функции и поля. Затем привяжите `measures` к этому ключу. Теперь "Type" показывает число строк, а "Industry" - сумму amount.

Проверьте после первой привязки, прежде чем писать вторую. Если добавить обе сразу и диаграмма сломается, вы не узнаете, какая неверна.

Внутри JSON каждой двойной кавычке в привязке нужен обратный слеш перед ней. Эту ошибку вы будете делать чаще всего. Копируйте работающую привязку и меняйте имена.
