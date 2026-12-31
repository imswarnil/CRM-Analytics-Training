---
title: 'Клиенты без сделок: сопоставление в SAQL'
description: У каких клиентов нет сделок? Сопоставьте клиентов и сделки левым cogroup. У клиентов без пары будет пустое значение.
lang: ru
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: Найти пробелы
icon: unplug
permalink: "/ru/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: Вопросы о том, чего нет
- at: 40
  label: Рецепт или запрос?
- at: 77
  label: Подготовьте два запроса
- at: 134
  label: Проверьте имена датасетов и полей
- at: 221
  label: Напишите левый cogroup
- at: 262
  label: Прочитайте пустые значения
questions:
- q: Когда искать клиентов без сделок в рецепте, а не в SAQL?
  a: Когда датасеты очень большие или ответ нужен многим дашбордам. Рецепт считает это один раз, а дашборд только фильтрует по флагу.
- q: Почему клиенты должны быть слева в этом cogroup?
  a: Левый cogroup сохраняет все группы первого потока. Сохранить нужно именно клиентов, даже без пары.
snippets:
- title: Каждый клиент со своей парой
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'Руководство по SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"Покажи всех клиентов без сделок" - частая и трудная просьба, потому что вы спрашиваете о записях, которых нет. Обычная диаграмма по сделкам не может их показать.

Идея - сопоставить два списка и посмотреть на пробелы:

1. Поставьте на дашборд один запрос по клиентам и один по сделкам, оба по названию клиента.
2. В SAQL загрузите оба датасета.
3. Используйте `cogroup` с `left`, чтобы каждый клиент остался, есть пара или нет.
4. Покажите название клиента с обеих сторон и число.

У клиентов со сделками название есть в обоих столбцах. У остальных во втором null. Это и есть клиенты, которых вы ищете.

Проверьте имена перед запуском. `opportunity` и `opportunities` могут оба существовать в одной организации, а поле клиента может называться `Account.Name` или `AccountId.Name`.

При десятках миллионов строк делайте это в рецепте, а не при каждой загрузке страницы.
