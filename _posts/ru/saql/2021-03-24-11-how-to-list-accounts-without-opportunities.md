---
title: Список клиентов без сделок в SAQL
description: Отфильтруйте сопоставленный список по is null, уберите вспомогательный столбец и проверьте результат. Сегодня anti join даёт то же короче.
lang: ru
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: Только пробелы
icon: filter-x
permalink: "/ru/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: Фильтр по is null
- at: 335
  label: Или фильтр по нулевому счётчику
- at: 364
  label: Уберите вспомогательный столбец
- at: 414
  label: Поставьте на дашборд
- at: 444
  label: Сравните с другим списком
questions:
- q: Что делает anti join в SAQL?
  a: 'Возвращает строки первого потока, у которых нет пары во втором. Semi join наоборот: только строки, у которых пара есть.'
- q: Почему фильтр по пустому названию клиента нельзя поставить до foreach?
  a: Null появляется только после того, как два потока сопоставлены и выведены. До этого такого столбца для фильтра нет.
- q: Как в SAQL проверить пустое значение?
  a: Через is null и is not null. Сравнение через == не работает, потому что null нельзя сравнивать.
snippets:
- title: Способ из видео
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'Короче сегодня: anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'Руководство по SAQL: semi и anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
В сопоставленном списке у каждого клиента без сделок стоит null. Две строки заканчивают работу.

1. **Отфильтруйте** готовые строки через `is null`. Останутся только клиенты без пары.
2. **Выведите снова** без вспомогательного столбца. Он был нужен для проверки, а теперь пуст в каждой строке.

Можно и посчитать сделки и оставить строки, где это число равно нулю. Выбирайте версию, которую вам легче читать.

Затем проверьте ответ. Поставьте рядом вторую диаграмму с клиентами, у которых сделки есть. Ни одно название не должно быть в обеих. Это занимает минуту и ловит неверное имя поля, из-за которого в списке оказались бы все клиенты.

Сейчас в SAQL есть более короткий путь, которого нет в видео: `join` с `anti`. Он возвращает строки первого потока без пары во втором. Используйте его по ID записи, ведь у двух клиентов может быть одно название.
