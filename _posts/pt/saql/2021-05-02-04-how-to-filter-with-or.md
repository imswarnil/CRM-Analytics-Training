---
title: Troque AND por OR em um filtro SAQL
description: Os filtros adicionados no designer precisam ser todos verdadeiros. Mude para SAQL, ponha duas condições entre parênteses com or e volte ao gráfico.
lang: pt
section: saql
number: 4
slug: how-to-filter-with-or
nav: Filtrar com OR
icon: split
permalink: "/pt/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: Os filtros são unidos com and
- at: 694
  label: Abra o modo SAQL
- at: 733
  label: Adicione parênteses e or
- at: 761
  label: Volte ao gráfico
questions:
- q: Qual é o símbolo SAQL para or?
  a: Duas barras verticais. Você também pode escrever a palavra or. Para and, use dois "e comerciais" ou a palavra and.
- q: Por que colocar parênteses em volta dos dois lados de um or?
  a: Sem eles, uma condição unida com and pode pertencer a só um lado. Os parênteses garantem que o filtro de data, por exemplo, valha para os dois.
snippets:
- title: Clientes ou negócio novo, neste ano
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
No designer, todos os filtros de uma consulta são combinados com "and". Um usuário pode pedir outra coisa: contas que são clientes **ou** negócios que são de negócio novo.

Esta é uma das menores mudanças úteis em SAQL:

1. Monte o gráfico com todos os filtros clicando.
2. Mude para o modo SAQL.
3. Ache a linha do filtro. Coloque as duas condições entre parênteses.
4. Troque a palavra entre elas por `or` ou use `||`.
5. Rode a consulta e volte ao gráfico.

Se a consulta tiver duas colunas com filtros próprios, mude as duas. Se esquecer uma, as colunas contam coisas diferentes e ninguém percebe.

Deixe o filtro de data fora dos parênteses. Ele precisa ser verdadeiro em todos os casos.

Se as duas condições são sobre o mesmo campo, você não precisa de nada disso. Um filtro normal com vários valores já significa "um destes".
