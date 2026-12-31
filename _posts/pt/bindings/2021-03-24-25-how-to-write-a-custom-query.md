---
title: Consulta custom para um toggle
description: Crie uma consulta custom cujas opções levam um campo, uma medida e um nome de ordenação. O editor os lê do dataset, sem digitar nomes de API.
lang: pt
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: Colunas custom
icon: list-checks
permalink: "/pt/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: Adicione um toggle e um gráfico
- at: 319
  label: Monte o gráfico a controlar
- at: 370
  label: Crie a consulta custom
- at: 441
  label: Uma coluna para o agrupamento
- at: 495
  label: Uma coluna para a medida
- at: 535
  label: Uma coluna para a ordenação
- at: 608
  label: Torne a seleção obrigatória
questions:
- q: O que é uma consulta custom no CRM Analytics?
  a: É uma consulta com linhas que você mesmo define, não vindas de um dataset. Normalmente alimenta um toggle ou lista, e os valores vão a outras consultas por bindings. Antes se chamava static step.
- q: Por que a consulta custom precisa de uma coluna para a ordenação?
  a: A ordenação usa o nome da medida, como sum_Amount. Quando a medida muda, o nome antigo não está mais na consulta, e a ordenação precisa mudar também.
snippets:
- title: O que cada opção deve levar
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
O editor avançado poupa muita digitação. Este exemplo tem duas opções, "Opportunity view" e "Account view", e cada uma muda o agrupamento, a medida e a ordenação de um gráfico.

1. Adicione um toggle e um gráfico. Monte o gráfico primeiro: soma do valor por nome da oportunidade, do maior para o menor.
2. Clique no toggle e volte à lista de datasets. No final, escolha **Create Custom Query**.
3. Digite os dois rótulos na coluna display.
4. Adicione uma coluna do tipo dimensão, chame de `group_by` e escolha os campos do dataset.
5. Adicione uma coluna do tipo medida: soma do valor na primeira opção, contagem de linhas na segunda.
6. Adicione uma coluna de texto `sort_by` com `sum_Amount` e `count`.
7. Defina a consulta como seleção única, obrigatória.

Os passos 4 e 5 são o grande ganho. O editor pega os nomes de API do dataset, então não dá para escrevê-los errado. A coluna de ordenação é texto simples, então confira essa você mesmo.
