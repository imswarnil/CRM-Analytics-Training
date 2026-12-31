---
title: O que é R ao quadrado? Uma explicação simples
nav: R² explicado
description: O R² diz quanto o erro da previsão diminui quando você usa uma coluna. Veja com cinco pontos, erros ao quadrado e uma fórmula simples.
lang: pt
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: "/pt/statistics/what-is-r-squared/"
video: HqbInfF2-18
start: 371.5
end: 537.4
moments:
- at: 371
  label: A cidade explica 35,3%
- at: 395
  label: Cinco pontos em um gráfico
- at: 408
  label: Chute com a média
- at: 439
  label: Por que os erros são elevados ao quadrado
- at: 491
  label: Chute de novo com x
- at: 519
  label: 40% menos erro é o R²
questions:
- q: Como você explicaria o R² a um usuário de negócio?
  a: Se você sempre chutar a média, comete certa quantidade de erro. O R² é a parte desse erro, medida em quadrados, que some quando você usa o modelo.
- q: Por que os erros são elevados ao quadrado antes de serem somados?
  a: Erros acima e abaixo da média se anulam, então a soma simples é zero. Quadrados são sempre positivos e dão mais peso aos erros grandes.
snippets:
- title: O cálculo do exemplo
  lang: text
  code: |
    R2 = 1 - (squared error with the model / squared error with the average)
    R2 = 1 - (7.93 / 13.24)
    R2 = 0.40
links:
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
O primeiro gráfico dá à cidade um valor de 35,3%. Esse número é o R² dela.

Aqui está a ideia com cinco pontos. Primeiro, ignore x e chute a média de y para cada ponto. Alguns chutes ficam altos demais e outros baixos demais. Se você somar os erros, eles se anulam, então primeiro eleve ao quadrado. O total é 13,24.

Agora desenhe uma linha que usa x. Os quadrados ficam menores e o total é 7,93. Isso é cerca de 60% do primeiro total, então 40% do erro sumiu. R² é 0,40.

Então o R² compara dois chutes: um que não sabe nada e um que usa a coluna. Em 0, a coluna não ajuda. Em 1, não sobra erro.

O Einstein Discovery calcula isso para cada coluna e mostra a mais forte primeiro. Por isso a cidade abre a história.

Uma coisa para lembrar: o R² mede quanto a coluna ajuda a previsão. Ele não diz que a coluna é a causa.
