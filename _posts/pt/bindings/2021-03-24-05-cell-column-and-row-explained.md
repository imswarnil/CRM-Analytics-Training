---
title: cell, column e row em bindings
description: Veja o que cell, column e row devolvem em um binding, quando usar asString ou asObject e por que uma lista dentro de outra quebra um filtro.
lang: pt
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column e row
icon: table-properties
permalink: "/pt/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString e asObject
- at: 1375
  label: Uma linha é uma lista de listas
- at: 1406
  label: Siga o formato que você substitui
- at: 1489
  label: Uma tabela com três linhas selecionadas
- at: 1528
  label: O que cell devolve
- at: 1567
  label: O que column e row devolvem
questions:
- q: Quando usar asObject e quando asString?
  a: Use asObject onde a consulta espera uma lista ou objeto, como um valor de filtro ou uma medida na forma compacta. Use asString onde espera texto, como uma cor ou um rótulo.
- q: O que row(Table_1.selection, [], []) devolve?
  a: Todas as linhas selecionadas com todas as colunas, como uma lista de listas. Uma lista de índices vazia significa todas as linhas.
- q: Você precisa de uma função de serialização no fim de um binding?
  a: Sim. A função de seleção pega os dados, e a última função dá o formato que a propriedade da consulta ou do widget espera.
snippets:
- title: Três linhas estão selecionadas em Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Funções de seleção de dados
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Duas escolhas decidem se um binding funciona: o que você pega e em que formato.

**O que você pega**

- `cell` devolve um valor.
- `column` devolve os valores de um campo como lista.
- `row` com várias linhas devolve uma lista que contém listas.

**Em que formato**

- `asString()` transforma os dados em texto. Use onde o arquivo tem texto, como uma cor.
- `asObject()` passa os dados sem mudar. Use onde o arquivo tem uma lista, como grupos ou valores de filtro.

Consultas SAQL têm o próprio conjunto, por exemplo `asEquality`, `asGrouping`, `asRange` e `asProjection`.

Antes de substituir parte do JSON, olhe o que está lá e conte os colchetes. Um valor de filtro tem um par. Se seu binding devolve dois, o widget mostra um erro.

Um bom jeito de aprender é selecionar algumas linhas em uma tabela e comparar a saída das três funções.
