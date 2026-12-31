---
title: cell, column e row em bindings
description: Veja o que cell, column e row devolvem em um binding do CRM Analytics, com uma tabela de três linhas selecionadas, e quais linhas e campos cada um pega.
lang: pt
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column e row
icon: table-properties
permalink: "/pt/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: Uma tabela com três linhas selecionadas
- at: 1538
  label: O que cell devolve
- at: 1570
  label: O que column devolve
- at: 1597
  label: O que row devolve
- at: 1648
  label: cell com asObject
questions:
- q: O que row(Table_1.selection, [], []) devolve?
  a: Todas as linhas selecionadas com todas as colunas, como uma lista de listas. Uma lista de índices vazia significa todas as linhas.
- q: Em cell(Table_1.selection, 0, "AccountId"), o que significa o 0?
  a: A primeira linha selecionada. A contagem começa em zero, então 2 é a terceira linha selecionada.
snippets:
- title: Há três linhas selecionadas em Table_1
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
Uma função de seleção decide o que você pega de uma consulta. Imagine uma tabela com três linhas selecionadas.

- `cell` devolve um valor. Você informa um número de linha e um campo. Os números de linha começam em 0.
- `column` devolve os valores de um campo de todas as linhas selecionadas, como lista.
- `row` devolve linhas inteiras. Você pode indicar números de linha e campos. Uma lista vazia significa todos.

`row` devolve uma lista que contém listas, mesmo quando você pega um só campo. Alguns lugares do JSON não aceitam esse formato, e o widget mostra um erro.

No fim você adiciona uma função para o formato, como `asString()` para uma célula ou `asObject()` para uma lista. Em respostas antigas você pode ver `cell` com `asObject()`. Aqui ele dá o mesmo resultado que `cell` com `asString()`.

Um bom jeito de aprender é selecionar algumas linhas em uma tabela e comparar a saída das três funções.
