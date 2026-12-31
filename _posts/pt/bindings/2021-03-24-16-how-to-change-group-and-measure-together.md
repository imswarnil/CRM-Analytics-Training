---
title: Mude grupo e medida com um só toggle
description: Escreva o binding dos grupos de um gráfico e adicione um segundo valor à consulta custom, para um clique mudar também a medida de contagem para soma.
lang: pt
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: Binding grupo e medida
icon: chart-column
permalink: "/pt/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: Escreva o binding do grupo
- at: 634
  label: Feche os parênteses e teste
- at: 672
  label: Mais de um valor por opção
- at: 698
  label: Uma medida como valor
- at: 754
  label: Faça o binding da medida
questions:
- q: Como um toggle pode mudar o agrupamento e a medida juntos?
  a: Dê a cada opção da consulta custom dois valores, um com o campo e um com a medida. Faça binding dos grupos no primeiro e das medidas no segundo.
- q: Como escrever uma contagem de linhas em uma medida compacta?
  a: Como o par count e asterisco. Uma soma é o par sum e o nome de API do campo.
snippets:
- title: Cada opção leva um campo e uma medida
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: A consulta do gráfico com os dois bindings
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Interactions de medida
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
O toggle está pronto e o column map está limpo. Agora conecte.

**O agrupamento.** Na consulta do gráfico, troque o conteúdo de `groups` por um binding que pega a coluna value da consulta custom. `column` com `asObject` devolve uma lista, então substitui também os colchetes.

**A medida.** Uma opção pode levar mais de um valor. Adicione uma segunda chave a cada opção no JSON, por exemplo `measure`, e guarde nela o par de função e campo. Depois faça o binding de `measures` nessa chave. Agora "Type" mostra uma contagem de linhas e "Industry" mostra a soma do valor.

Teste depois do primeiro binding, antes de escrever o segundo. Se adicionar os dois de uma vez e o gráfico falhar, você não sabe qual está errado.

Dentro do JSON, toda aspa dupla em um binding precisa de uma barra invertida antes. Esse é o erro que você mais vai cometer. Copie um binding que funciona e mude os nomes.
