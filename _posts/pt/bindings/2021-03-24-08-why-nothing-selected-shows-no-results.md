---
title: Por que um binding não mostra nada sem seleção
description: Com asString, uma seleção vazia vira a palavra null e o gráfico fica vazio. Com asObject, o filtro é pulado. Confira você mesmo em Show Details.
lang: pt
section: bindings
number: 8
slug: why-nothing-selected-shows-no-results
nav: Sem nada selecionado
icon: circle-dot
permalink: "/pt/bindings/why-nothing-selected-shows-no-results/"
video: cTMxqvR6Txc
start: 315.0
end: 614.8
moments:
- at: 315
  label: Ache os bindings em um dashboard
- at: 362
  label: Show Details em um widget
- at: 443
  label: cell com asString e sem seleção
- at: 501
  label: cell com asObject e sem seleção
- at: 552
  label: Duas linhas selecionadas, um valor usado
questions:
- q: Como depurar um binding sem abrir o JSON?
  a: Abra o menu do widget e escolha Show Details. Você vê a consulta original com o binding e a consulta depois que os valores foram preenchidos.
- q: Duas barras estão selecionadas, mas o gráfico mostra só uma. Por quê?
  a: O binding usa cell, que devolve um único valor. Use column para passar todos os valores selecionados.
- q: Que linha selecionada o índice 0 devolve?
  a: A primeira na ordem da consulta, não a que o usuário clicou primeiro.
snippets:
- title: Um filtro que é pulado quando nada está selecionado
  lang: json
  code: |
    "filters": [
      [
        "OpportunityId",
        "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
        "in"
      ]
    ]
---
Dois bindings parecem quase iguais, mas se comportam de forma diferente antes do primeiro clique.

Com `cell(...).asString()` e sem seleção, a consulta procura um registro cujo ID é a palavra "null". Não existe, então o widget diz que não achou resultados.

Com `cell(...).asObject()`, o filtro recebe um valor vazio de verdade. O filtro não é aplicado e todas as linhas ficam visíveis. Para a maioria dos dashboards, é isso que você quer.

Não precisa adivinhar. Abra o menu do widget, escolha **Show Details** e depois a visão mais longa. Ela mostra duas versões da consulta:

- a original, com seu binding dentro
- a final, com os valores preenchidos

Compare depois de cada clique.

Se duas linhas estão selecionadas, o índice 0 devolve só uma. Ele segue a ordem da consulta, então a ordem dos seus cliques não faz diferença.

Teste cada binding três vezes: sem seleção, com uma e com duas.
