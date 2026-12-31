---
title: 'toArray: monte uma medida ou filtro em um binding'
description: Use toArray para colocar valores separados em uma lista, como uma função e um campo para uma medida, ou um campo e um valor para um filtro completo.
lang: pt
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: Listas com toArray
icon: list-plus
permalink: "/pt/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: Soma ou contagem a partir de um toggle
- at: 1345
  label: Uma medida em duas partes
- at: 1358
  label: Um filtro completo em um binding
- at: 1408
  label: Leia o resultado passo a passo
questions:
- q: O que o toArray faz em um binding?
  a: Transforma valores soltos em uma lista, e listas em uma lista de listas. Você precisa dele quando cell devolve um valor, mas a propriedade da consulta espera uma lista.
- q: Como uma medida é guardada em uma consulta compacta?
  a: Como uma pequena lista com a função e o campo, por exemplo sum e Amount. Todas as medidas juntas formam uma lista dessas listas.
snippets:
- title: A função vem do toggle, o campo é fixo
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: O que o toArray devolve
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
Em uma consulta compacta, uma medida é uma pequena lista com duas partes: a função e o campo. Um toggle pode dar só a função, por exemplo "sum" ou "count". O `toArray` coloca a parte que falta ao lado.

O dashboard de prática usa o mesmo truque em um filtro. O primeiro item é o nome do campo, escrito como texto fixo. O segundo é o valor selecionado, que também precisa ser uma lista, então há um `toArray` dentro do primeiro.

Para ler um binding assim, comece pelos parênteses mais internos:

1. O que o `cell` devolve?
2. Como fica a lista depois do primeiro `toArray`?
3. O formato final bate com o JSON que você está substituindo?

Muitas vezes há um jeito mais simples. Se os valores da consulta custom já trazem a função e o campo em par, um `cell` com `asObject` basta. Escolha a versão que a próxima pessoa consiga ler.
