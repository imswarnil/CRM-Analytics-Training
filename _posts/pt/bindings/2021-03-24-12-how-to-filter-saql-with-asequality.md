---
title: 'asEquality: binding em um filtro SAQL'
description: 'Em uma consulta SAQL, o asEquality escreve a condição inteira do filtro: campo, operador e valores selecionados. Veja como trata um, vários ou nenhum.'
lang: pt
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: Filtrar consulta SAQL
icon: funnel
permalink: "/pt/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: Uma consulta SAQL é diferente
- at: 1210
  label: Como o SAQL escreve um filtro
- at: 1238
  label: O nome do campo não está na consulta
- at: 1256
  label: asEquality escreve a condição
- at: 1288
  label: Funções parecidas para grupos e ordem
questions:
- q: O que o asEquality devolve para um valor e para vários valores?
  a: Para um valor, escreve campo == valor. Para uma lista, usa o operador in com todos os valores.
- q: O que o asEquality faz quando nenhuma linha está selecionada?
  a: Escreve uma condição que aceita tudo, então a consulta não é filtrada. Se uma linha está selecionada e o valor é nulo, ele filtra por is null.
- q: Que função faz o binding do group by de uma consulta SAQL?
  a: asGrouping. Ela escreve um campo, ou vários entre parênteses, no formato que o SAQL precisa.
snippets:
- title: Filtrar por todos os estágios selecionados
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: O que o filtro vira
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Interactions de filtro
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
Em SAQL, um filtro é uma frase: `filter q by` um campo, um operador e os valores. O binding precisa escrever essa frase, então `asObject` não ajuda aqui.

`asEquality("StageName")` faz isso por você. Você passa o nome do campo como argumento. A função adiciona o operador e coloca os valores no formato certo. Por isso você não vê o nome do campo na consulta fora do binding, o que parece estranho da primeira vez.

O que ela escreve depende dos dados:

- um valor de `cell`: campo igual a valor
- uma lista de `column`: campo na lista
- nenhuma seleção: uma condição que deixa toda linha passar

Outras partes do SAQL têm uma função do mesmo tipo: `asGrouping`, `asOrder`, `asProjection`, `asRange` e `asDateRange`.

O argumento é o campo da consulta que você está filtrando. Pode ter um nome diferente do campo na consulta de origem, então confira os dois quando copiar um binding.
