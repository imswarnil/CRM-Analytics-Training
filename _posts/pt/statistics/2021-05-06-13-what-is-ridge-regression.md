---
title: O que é regressão ridge? O exemplo do jogo da toupeira
nav: Regressão ridge
description: A regressão ridge empurra os coeficientes para baixo e os sinais fracos somem. Veja o que o lambda faz e o que dá errado se for pequeno ou grande.
lang: pt
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/pt/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: Toupeiras fortes e fracas
- at: 554
  label: 'Sem martelo: regressão comum'
- at: 568
  label: Bata mais forte, o erro cai
- at: 592
  label: 'Forte demais: underfitting'
- at: 623
  label: Ache o melhor lambda
questions:
- q: O que é o lambda na regressão ridge?
  a: A força da penalidade sobre coeficientes grandes. Em 0 você tem a regressão comum. Conforme cresce, os coeficientes encolhem em direção a zero.
- q: Como a ridge difere da lasso?
  a: A ridge deixa os coeficientes menores, mas normalmente mantém todas as colunas. A lasso pode zerar alguns, então ela também seleciona colunas.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Pense no jogo de fliperama em que se bate em toupeiras com um martelo. Cada coluna do modelo é uma toupeira. Uma toupeira forte carrega um sinal real. Uma fraca é só ruído.

A regressão comum não usa martelo, então todas as toupeiras ficam de pé, e o erro de teste no exemplo é 235. A regressão ridge bate em todas. As fortes continuam de pé e as fracas caem.

O tamanho do martelo se chama **lambda**.

- Um lambda pequeno já corta muito o erro.
- Um maior traz os coeficientes para um tamanho normal.
- Um enorme achata tudo. O modelo passa a ignorar suas colunas, o que se chama underfitting.

O melhor valor fica em algum lugar no meio. Teste muitos valores, desenhe o erro de teste de cada um e pegue o ponto mais baixo. Neste exemplo é 0,844.

Você não define o lambda no Einstein Discovery. Ele é escolhido para você. Hoje você também pode escolher outro algoritmo nas configurações do modelo, mas a regressão continua sendo a mais fácil de explicar aos usuários.
