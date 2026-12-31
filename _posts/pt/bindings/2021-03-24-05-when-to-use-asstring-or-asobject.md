---
title: asString ou asObject em bindings do CRM Analytics
description: Aprenda o que asString e asObject fazem no fim de um binding, que formato cell, column e row pedem e como conferir o JSON que você vai substituir.
lang: pt
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString ou asObject
icon: table-properties
permalink: "/pt/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: A última parte de um binding
- at: 1317
  label: O que cada um devolve
- at: 1379
  label: Uma linha é uma lista de listas
- at: 1403
  label: Siga o formato que você substitui
- at: 1452
  label: Uma cor é um texto
questions:
- q: Quando você usa asObject e quando usa asString?
  a: Use asObject onde a consulta espera uma lista ou objeto, como um valor de filtro ou uma medida na forma compacta. Use asString onde espera texto, como uma cor ou um rótulo.
- q: Você precisa de uma função de serialização no fim de um binding?
  a: Sim. A função de seleção pega os dados, e a última função dá o formato que a propriedade da consulta ou do widget espera.
---
A última parte de um binding decide o formato dos dados.

- `asString()` transforma os dados em texto entre aspas duplas. Use onde o arquivo tem texto, como uma cor.
- `asObject()` passa os dados sem mudar. Use onde o arquivo tem uma lista, como grupos ou valores de filtro.

Essas duas são as mais comuns em consultas na forma compacta. Consultas SAQL têm o próprio conjunto, como `asRange`, `asProjection` e `asGrouping`.

O formato também depende da função de seleção:

- `cell` dá um valor.
- `column` dá uma lista.
- `row` dá uma lista que contém listas.

Antes de substituir parte do JSON, olhe o que está lá agora e conte os colchetes. Uma medida na forma compacta tem uma lista dentro de outra. Uma cor de fundo é só texto. Se o seu binding devolver um formato diferente, o widget pode mostrar um erro.
