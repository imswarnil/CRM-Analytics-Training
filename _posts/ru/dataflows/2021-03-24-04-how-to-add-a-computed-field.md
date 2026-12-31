---
title: 'computeExpression: добавление поля в потоке данных'
description: Добавьте в поток узел computeExpression и выражением case пронумеруйте стадии продаж, чтобы диаграммы сортировали их в порядке, как продаёт команда.
lang: ru
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: Добавить вычисляемое поле
icon: calculator
permalink: "/ru/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: Выберите, куда поставить узел
- at: 750
  label: Назовите узел и выберите источник
- at: 764
  label: Что значит merge with source
- at: 790
  label: Напишите поле порядка стадий
- at: 846
  label: Проверьте SAQL перед вставкой
questions:
- q: Что делает Merge with source в узле computeExpression?
  a: Когда включено, на выходе все входные поля плюс новые. Когда выключено, в следующий узел идут только новые поля.
- q: Зачем ставить case в поток данных, а не в дашборд?
  a: Тогда он считается один раз при загрузке данных, и все линзы и дашборды используют одно правило. В дашборде он выполнялся бы с каждым запросом и копировался во многие места.
snippets:
- title: Нумерация стадий продаж
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: обзор преобразований потока данных'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Узел computeExpression работает с одной строкой за раз. Здесь он добавляет номер к каждому названию стадии, потому что диаграммы сортируют текст по алфавиту, а не по процессу продаж.

1. Найдите последний узел перед register и запомните его имя. Оно понадобится на следующем шаге.
2. Добавьте узел compute expression и выберите тот узел источником.
3. Оставьте **Merge with source** включённым, иначе исходные поля пропадут.
4. Добавьте поле, задайте тип Text и вставьте выражение `case`.
5. Сохраните.

Ставьте узел после всех augment, поля которых используете. Поля клиента не существует, пока клиент не присоединён.

Это окно не проверяет ваш SAQL. Ошибка проявится только при запуске потока. Сначала попробуйте выражение в редакторе SAQL линзы, потом перенесите.

Всегда пишите `else`, чтобы стадия, добавленная в следующем году, тоже получила значение.
