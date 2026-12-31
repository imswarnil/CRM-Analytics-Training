---
title: 'SAQL union: два столбца в строки'
description: Создайте по потоку на каждый год с одинаковыми именами полей и объедините их union. В результате есть столбец года, пригодный для любой диаграммы.
lang: ru
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: Объединить через union
icon: rows-3
permalink: "/ru/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: Как строится запрос
- at: 804
  label: Потоки и лимит
- at: 846
  label: 'Первый поток: прошлый год'
- at: 915
  label: Запускайте после каждого изменения
- at: 952
  label: 'Второй поток: этот год'
- at: 993
  label: Объедините их через union
- at: 1053
  label: Обратно к диаграмме
questions:
- q: Что делает union в SAQL?
  a: Ставит строки двух или нескольких потоков друг под другом. У потоков должны быть одинаковые имена полей и структура.
- q: Какой поток показывает запрос SAQL?
  a: Последний. Потоки выше - лишь шаги на пути, что помогает проверять запрос по частям.
- q: В чём разница между union и cogroup?
  a: Union добавляет строки друг под друга. Cogroup сопоставляет группы двух потоков по общему полю и ставит их значения рядом.
snippets:
- title: Два потока, один результат
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'Руководство по SAQL: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
Запрос уже возвращает одну строку с прошлым и этим годом. Теперь постройте по маленькому потоку на каждый год.

1. Первый поток берёт прошлый год. Он создаёт текстовое поле года и поле суммы.
2. Второй поток делает то же для этого года с точно такими же двумя именами полей.
3. `union` ставит один под другим.
4. Лимит в конце действует на итоговый поток.

Текстовые значения - в двойных кавычках. Имена полей - в одинарных. Если перепутать, будет ошибка.

Выполняйте запрос после каждой новой строки. SAQL показывает только последний поток, поэтому каждую часть видно по мере построения. В видео неверное имя потока в строке limit возвращает старый результат. Проверьте это первым делом, когда изменение будто ничего не делает.

Прежде чем нажать Done, переключитесь из таблицы обратно на тип диаграммы. Дальнейшие изменения фильтров придётся делать в тексте SAQL.
