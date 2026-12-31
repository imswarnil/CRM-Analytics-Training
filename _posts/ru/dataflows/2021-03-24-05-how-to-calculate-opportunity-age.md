---
title: Расчёт возраста сделки в потоке данных
description: Посчитайте через daysBetween, сколько дней открыта сделка, добавьте дату последнего запуска, подключите новый узел и запустите поток без ошибок.
lang: ru
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: Возраст сделки в днях
icon: calendar-clock
permalink: "/ru/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: Создайте числовое поле возраста
- at: 918
  label: Как daysBetween читает даты
- at: 976
  label: Precision, scale и значение по умолчанию
- at: 1010
  label: Добавьте дату запуска
- at: 1058
  label: Подключите новый узел и запустите
questions:
- q: Как посчитать возраст открытой сделки в SAQL?
  a: Через daysBetween с датой создания и now(). Сначала преобразуйте дату создания, например toDate(CreatedDate_sec_epoch).
- q: Что такое precision и scale у числового поля?
  a: Precision - общее число цифр, которое вмещает поле. Scale - сколько из них идёт после десятичной запятой.
- q: Поток данных падает на новом поле даты. Что проверить первым?
  a: Формат даты. Он должен совпадать с тем, как записано значение, включая часть со временем, если она есть.
snippets:
- title: Дни с открытия для открытых и закрытых сделок
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: обзор преобразований потока данных'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Для закрытой сделки считайте от даты создания до даты закрытия. Для открытой - от даты создания до сегодня.

Передать дату в `daysBetween` можно двумя способами. Можно взять поле, оканчивающееся на `_sec_epoch`, - это дата в виде числа. Или преобразовать текст самому, и тогда формат должен совпадать точно. В дате создания есть время. В дате закрытия нет.

Задайте тип Numeric, scale 0, потому что нужны целые дни, и значение по умолчанию 0.

Третье поле хранит время запуска. Поставьте его на дашборд, чтобы было видно, насколько стары данные. Полю даты нужен формат, а редактор его не проверяет.

Теперь подключите узел. Откройте узел register и смените его источник или перетащите стрелку, но осторожно: кнопка удаления рядом. Обновляйте поток и запускайте после каждого небольшого изменения.
