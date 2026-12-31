---
title: Что такое dataflow, XMD, JSON дашборда и SAQL
nav: Четыре термина
description: 'Четыре технических слова простым языком: потоки и рецепты готовят данные, XMD задаёт вид полей, JSON описывает дашборд, SAQL - это запрос.'
lang: ru
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/ru/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: Каждая диаграмма - это набор инструкций
- at: 251
  label: Потоки данных и рецепты
- at: 266
  label: 'XMD: названия, форматы и цвета'
- at: 292
  label: JSON дашборда
- at: 306
  label: SAQL
questions:
- q: Что такое XMD в CRM Analytics?
  a: 'Расширенные метаданные: файл JSON, привязанный к датасету, с названиями полей, форматами чисел, цветами и действиями. Он меняет вид данных, а не сами данные.'
- q: Что такое SAQL и обязательно ли его знать?
  a: Это язык запросов, стоящий за линзами и дашбордами. Конструктор пишет его за вас, поэтому он нужен только для запросов, которые конструктор не может сделать.
snippets:
- title: 'Небольшой запрос SAQL: сумма по стадиям'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: обзор JSON дашборда'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: структура файла XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
Диаграмма - это результат инструкций: какие данные, какой фильтр, какая группировка, какой показатель, какой тип диаграммы, какие цвета. Технические слова - это названия мест, где живут эти инструкции.

- **Потоки данных и рецепты** переносят данные из источника в датасет и по пути их меняют.
- **XMD** (extended metadata, расширенные метаданные) принадлежит датасету. В нём хранятся названия, форматы чисел, цвета и действия. Считайте его краской: он меняет вид, но никогда не значения.
- **JSON дашборда** - это дашборд, записанный текстом. В нём перечислены все запросы и виджеты и сказано, как они влияют друг на друга.
- **SAQL** - это язык запросов. Вы собираете диаграмму мышкой, а CRM Analytics пишет SAQL за вас. Сами вы пишете его, только когда мышки недостаточно.

Первые два живут на уровне данных, последние два - на дашборде.

Вначале достаточно понимать, о каком из них говорит коллега.
