---
title: 'computeRelative: compare uma linha com a anterior'
description: computeRelative lê a linha anterior, a próxima ou a primeira de um grupo. Use para guardar o último estágio, o último valor e a variação entre snapshots.
lang: pt
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: O que faz computeRelative
icon: arrow-up-down
permalink: "/pt/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: Mesma linha ou entre linhas
- at: 1141
  label: Primeira, anterior, atual e próxima
- at: 1170
  label: Usos comuns
- at: 1206
  label: Os campos que vamos criar
- at: 1239
  label: Envie o arquivo de snapshots
questions:
- q: Qual é a diferença entre computeExpression e computeRelative?
  a: computeExpression usa campos da mesma linha. computeRelative lê o mesmo campo em outras linhas de um grupo ordenado, como a anterior ou a primeira.
- q: Dê um caso de negócio para o computeRelative.
  a: Mostrar quais negócios regrediram. Com uma linha por negócio por mês, ele guarda o estágio e o valor anteriores ao lado dos atuais, para você filtrar pela mudança.
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Algumas perguntas precisam de duas linhas. Este negócio cresceu desde o mês passado? Em que estágio estava antes? Um nó computeExpression vê só uma linha. Um nó computeRelative consegue olhar para cima e para baixo.

Ele tem quatro posições: a linha atual, a anterior, a próxima e a primeira do grupo. Não existe "última", mas dá para obtê-la ordenando ao contrário.

Você pode fazer coisas parecidas em um dashboard com funções de janela. A diferença é que um dataflow salva a resposta como uma coluna normal. Aí você pode filtrar e agrupar por ela.

O exercício usa um pequeno arquivo CSV. Ele tem as mesmas oportunidades, salvas uma vez por mês durante alguns meses, com o estágio e o valor naquele momento. Com ele vamos criar três campos:

1. O estágio anterior.
2. Se o valor subiu, caiu ou ficou igual.
3. A variação em porcentagem.

Envie o arquivo como um dataset primeiro e espere ser criado.
