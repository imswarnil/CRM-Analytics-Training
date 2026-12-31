---
title: 'asDateRange: binding de intervalo de datas em SAQL'
description: Dê aos usuários suas opções de data em um toggle e passe início e fim a uma consulta SAQL com asDateRange, para intervalos que o widget não oferece.
lang: pt
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Intervalo de datas
icon: calendar-clock
permalink: "/pt/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: Misture partes de data em um filtro
- at: 1049
  label: Mostre uma data em um widget de texto
- at: 1079
  label: Uma consulta custom com intervalos
- at: 1107
  label: Mais exemplos para aprender
questions:
- q: O que o asDateRange precisa como entrada?
  a: Um início e um fim, em uma lista. Podem ser datas relativas, como current year e current day, ou datas fixas. Se um for nulo, o intervalo fica aberto desse lado.
- q: O que acontece com o asDateRange quando a entrada é nula?
  a: Ele escreve uma condição que aceita todas as datas, então a consulta não é filtrada.
snippets:
- title: Opções com início e fim
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: O filtro na consulta SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Filtros de intervalo de datas
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
O widget de data cobre a maioria das necessidades. Às vezes os usuários querem alguns botões com intervalos seus, como "Este ano até agora" e "Próximos 30 dias".

Monte com uma consulta custom e uma consulta SAQL:

1. Na consulta custom, dê a cada opção um rótulo e um par de valores: o início e o fim.
2. Mostre como um toggle.
3. Na consulta SAQL, faça o binding do filtro com `asDateRange`. O argumento é a data, escrita com os campos de ano, mês e dia.

Um intervalo inclui o primeiro e o último dia. Deixe um lado vazio (`null`) para "tudo até hoje".

Primeiro veja se o trabalho pertence aos dados. Se precisar dos mesmos buckets em vários dashboards, crie um campo na receita. Um filtro normal faz o resto, e não há binding para manter.

Para mostrar um grupo de data em um widget de texto, use `cell` com o nome completo do campo, com os tis, e `asString`.
