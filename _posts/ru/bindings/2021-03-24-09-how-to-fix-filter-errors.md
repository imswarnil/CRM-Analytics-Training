---
title: 'Ошибки фильтра в привязке: column, row, asObject'
description: Компактный фильтр ждёт один простой список. Почему column с asObject работает, row даёт ошибку, а asString тихо не находит ничего.
lang: ru
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Ошибки column и row
icon: triangle-alert
permalink: "/ru/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column с asObject работает
- at: 634
  label: Чего ждёт фильтр
- at: 663
  label: row с asObject даёт ошибку
- at: 707
  label: column с asString не находит ничего
- at: 796
  label: row с asString не находит ничего
questions:
- q: Какую привязку взять для фильтра с несколькими выбранными значениями в компактном запросе?
  a: column с asObject. Он возвращает простой список, как раз то, чего ждёт оператор in.
- q: Привязка без ошибки, но диаграмма всегда пустая. Что может быть не так?
  a: Вероятно, список превратился в текст через asString. Фильтр ищет этот текст со скобками и кавычками и ничего не находит.
- q: Какие два вида ошибок привязок бывают?
  a: Ошибки проверки от неверного синтаксиса, например неэкранированных кавычек. Ошибки выполнения возникают на ходу, когда нет колонки или у данных не та форма.
snippets:
- title: Хорошо и плохо для компактного фильтра
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Ошибки interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
Фильтр компактного запроса принимает один список значений. Учебный дашборд пробует на нём четыре сочетания.

- **column + asObject** работает. Три выбранные строки дают список из трёх ID.
- **row + asObject** даёт ошибку, как только вы кликнете. Результат - список внутри списка, одна скобка лишняя.
- **column + asString** не даёт ни ошибки, ни строк. Список становится одним куском текста вместе со скобками и кавычками, а записи с таким ID нет.
- **row + asString** заканчивается так же.

Тихие случаи отнимают больше всего времени, потому что дашборд выглядит здоровым. Когда диаграмма пуста, откройте Show Details и посмотрите на значение в итоговом запросе. Обратные слеши перед кавычками значат, что список превратился в текст.

Правило для компактных фильтров короткое: `column` для значений, `asObject` для формы.
