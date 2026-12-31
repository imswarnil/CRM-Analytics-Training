---
title: Misture anos e dias em um filtro de data
description: O filtro de data relativa usa uma unidade nas duas pontas. Edite no JSON do dashboard para ir do início de um ano até um número de dias a partir de hoje.
lang: pt
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: Misturar unidades
icon: calendar-cog
permalink: "/pt/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: O que o filtro de data oferece
- at: 1310
  label: Um intervalo que ele não faz
- at: 1340
  label: Crie um filtro parecido
- at: 1356
  label: Mude os números no JSON
- at: 1398
  label: Teste com suas próprias datas
questions:
- q: Em um filtro de data relativa, o que significam ["year", 0] e ["day", -30]?
  a: O primeiro é o ano atual e o segundo é o dia de 30 dias atrás. Zero é o período atual, o sinal de menos volta e o de mais avança.
- q: Editar o JSON é o único jeito de misturar unidades de data?
  a: Não. Em SAQL você pode escrever um intervalo de "current year" a "30 days ago". A mudança no JSON mantém a consulta no formato compacto.
snippets:
- title: Os dois pares no filtro JSON
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: O mesmo intervalo em SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'Guia de SAQL: filtros por tempo'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
Com datas relativas na janela de filtro, as duas pontas normalmente usam a mesma unidade: ano para ano, trimestre para trimestre. A única exceção é um intervalo que termina hoje. Você não consegue escolher "do início deste ano até 30 dias atrás".

Ainda dá para conseguir sem reescrever a consulta:

1. Crie uma consulta e escolha o filtro mais próximo, o ano atual até hoje.
2. Dê à consulta um nome que você consiga achar de novo.
3. Abra o JSON do dashboard e procure o nome.
4. No filtro você vê dois pares, cada um com uma unidade e um número. Zero significa o atual.
5. Mude o segundo número para -30 ou mude a unidade para quarter ou month.
6. Escolha Done e confira o gráfico.

Um gráfico vazio nem sempre significa erro. Os dados de uma org de prática podem ser antigos, e aí nenhum registro cai no intervalo. Tente um intervalo maior antes de procurar um erro.
