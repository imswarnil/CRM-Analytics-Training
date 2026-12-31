---
title: Преобразования потока данных простыми словами
description: 'Что делает каждый узел потока данных: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update, register и когда что нужно.'
lang: ru
section: dataflows
number: 3
slug: transformations-explained
nav: Все преобразования
icon: shapes
permalink: "/ru/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Конструктор датасетов
- at: 449
  label: sfdcDigest читает объект Salesforce
- at: 550
  label: Edgemart загружает готовый датасет
- at: 570
  label: Append и augment
- at: 616
  label: Два способа вычислить поле
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: В чём разница между append и augment?
  a: 'Append ставит строки одного источника под строки другого. Augment - это lookup: он сохраняет строки левого источника и добавляет столбцы из правого по ключу.'
- q: В augment сделок с клиентами какой источник левый?
  a: Сделки. Левый источник задаёт строки, которые останутся, а поля клиента подтягиваются справа.
- q: Когда нужен узел edgemart?
  a: Когда поток должен читать уже существующий датасет, например созданный из файла CSV или другим потоком.
links:
- title: 'Salesforce Ben: обзор преобразований потока данных'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: изучаем уровень данных'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Чтение данных**
- `sfdcDigest` читает поля объекта Salesforce.
- `digest` читает объект, синхронизированный из внешнего подключения.
- `edgemart` загружает уже существующий датасет, например загруженный из CSV.

**Объединение**
- `append` складывает строки друг на друга.
- `augment` подтягивает дополнительные столбцы по ключу. Подробные записи держите слева, то есть сделки слева, а клиенты справа.

**Изменение**
- `computeExpression` создаёт поле из значений той же строки.
- `computeRelative` создаёт поле из других строк, например предыдущей.
- `dim2mea` превращает измерение в показатель.
- `flatten` записывает иерархию в одну строку.
- `filter` оставляет часть строк, `sliceDataset` убирает или оставляет столбцы, а `update` заменяет значения через lookup.

**Сохранение**
- `sfdcRegister` записывает результат как датасет.

Конструктор датасетов - это ускоренный путь, который сам пишет узлы digest, augment и register. Если строите вручную, не забудьте узел register. Без него работа делается в памяти и затем теряется.
