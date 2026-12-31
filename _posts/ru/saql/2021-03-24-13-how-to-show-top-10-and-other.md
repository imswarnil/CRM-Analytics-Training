---
title: Топ-10 плюс Other в SAQL с offset и union
description: Покажите десять крупнейших клиентов, а остальных - одним столбцом Other. Limit для первой части, offset для остатка, union, чтобы соединить.
lang: ru
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Топ-10 плюс Other
icon: trophy
permalink: "/ru/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'Вопрос: первая десятка и остальные'
- at: 743
  label: 'Первая часть: limit 10'
- at: 768
  label: Загружайте датасет только раз
- at: 809
  label: 'Вторая часть: offset 10'
- at: 862
  label: Соберите остальных в Other
- at: 911
  label: Соедините и постройте диаграмму
questions:
- q: В каком порядке идут order, offset и limit?
  a: Сначала order, затем offset, затем limit. Offset без сортировки не имеет смысла, потому что пропущенными могли бы быть любые строки.
- q: Почему диаграмма топ-10 без "Other" иногда вводит в заблуждение?
  a: Не видно, сколько не показано. Десять клиентов могут быть большей частью бизнеса или лишь малой его долей.
- q: Что делает group by all?
  a: Помещает все строки в одну группу, и агрегаты возвращают одну строку итога.
snippets:
- title: Десять крупнейших клиентов и Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'Руководство по SAQL: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
Диаграмма топ-10 прячет остальной бизнес. Ещё один столбец, "Other", показывает, насколько велик этот остаток.

1. Загрузите датасет один раз и дайте этому потоку своё имя.
2. **Первая часть.** Сгруппируйте по клиенту, сложите сумму, отсортируйте по убыванию и возьмите десять строк через `limit`.
3. **Вторая часть.** Сделайте ту же группировку и сортировку, но пропустите первые десять строк через `offset`.
4. Всё оставшееся соберите в одну группу и назовите "Other".
5. Соедините две части через `union`.

Обе части должны использовать одинаковый порядок сортировки. Иначе клиент может оказаться и в десятке, и в "Other", или нигде.

Имена полей тоже должны совпадать, иначе `union` не сможет их выстроить.

Offset легко проверить: поставьте 9, и десятый клиент должен появиться первым среди остальных. Верните 10, и он пропадёт.
