---
title: Binding da medida e da ordenação de um gráfico
description: Uma consulta custom guarda a medida em duas colunas, função e campo. Faça o binding das duas com row e depois do nome de ordenação como texto.
lang: pt
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: Medida e ordenação
icon: arrow-down-narrow-wide
permalink: "/pt/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: A medida ainda é fixa
- at: 1208
  label: Use row para a medida
- at: 1252
  label: Função e campo
- at: 1310
  label: Selection, object, copie
- at: 1353
  label: Faça o binding da ordenação como texto
- at: 1469
  label: Teste o toggle completo
questions:
- q: Por que row funciona em medidas, mas não em um filtro?
  a: A propriedade measures é uma lista de listas, e row devolve exatamente isso. Um filtro quer uma lista simples.
- q: Depois do binding da medida, o gráfico falha só em uma opção. Onde você olha?
  a: Na ordenação. Ela pode ainda nomear a medida da outra opção, que não está na consulta agora.
snippets:
- title: Uma medida precisa de função e campo
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: A ordenação precisa de um nome
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Interactions de medida
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Duas partes do gráfico ainda são fixas: a medida e a ordenação.

**Medida.** A consulta custom guarda uma medida em duas colunas, a função e o campo. Você precisa das duas, então escolha **row**, depois a coluna da função e em seguida a coluna do campo. A ordem importa, porque a consulta espera a função primeiro. O resultado é uma lista de listas, que é o que `measures` guarda. Escolha selection e object, copie e troque o valor inteiro, com os colchetes.

**Ordenação.** Aqui você troca só um nome dentro de aspas existentes, como `sum_Amount`. Um valor como texto basta: `cell`, linha 0, coluna `sort_by`, como string. Deixe os colchetes e as aspas como estão.

Isso mostra de novo a regra principal dos bindings. Olhe o que você substitui e escolha a função que devolve o mesmo formato.

Depois de salvar, um clique muda o agrupamento, a medida e a ordem. O mesmo padrão pode alternar entre os cinco primeiros e os cinco últimos, ou mudar as colunas de uma tabela.
