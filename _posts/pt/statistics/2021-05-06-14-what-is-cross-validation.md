---
title: Validação cruzada K-fold no Einstein Discovery
nav: Validação cruzada
description: Uma só divisão de teste pode escolher o modelo errado por sorte. Veja como a validação cruzada usa cada linha para treino e teste e dá um erro honesto.
lang: pt
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/pt/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: Troque os dados de treino e teste
- at: 676
  label: A fraqueza de uma só divisão
- at: 702
  label: Duas metades, dois melhores valores
- at: 728
  label: Use a média e depois todas as linhas
- at: 756
  label: Uma estimativa honesta do erro
- at: 782
  label: Quatro folds no Einstein Discovery
questions:
- q: O que a validação cruzada k-fold faz?
  a: Ela corta os dados em k partes. Cada parte é o conjunto de teste uma vez, enquanto o modelo aprende com as outras, e os resultados são tirados em média.
- q: Quantos folds o Einstein Discovery usa?
  a: Quatro. Cada fold tem cerca de 25% das linhas, e a página de métricas mostra o resultado de cada um.
- q: Um fold é muito pior que os outros. O que isso pode significar?
  a: O modelo não é estável. Os dados podem ser poucos, ou um grupo de linhas pode ser muito diferente do resto.
links:
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
O melhor lambda no primeiro teste foi 0,844. Agora troque as duas metades: treine com os antigos pontos de teste e teste nos antigos pontos de treino. Outro lambda vence. Então, com uma única divisão, o seu melhor modelo depende de sorte.

A validação cruzada resolve isso:

1. Corte os dados em partes iguais.
2. Guarde uma parte para teste e treine nas outras.
3. Repita até cada parte ter sido o teste uma vez.
4. Pegue a configuração com a melhor média.
5. Crie o modelo final com todas as linhas.

Nenhuma linha é desperdiçada, porque no fim todas são usadas no treino.

Você também tem um erro mais honesto. Medido nas linhas com que aprendeu, o modelo final tem um erro quadrático médio de 1,58. Medido em linhas separadas, é 2,68. O segundo número é o que você conta aos usuários.

O exemplo usa duas partes. O Einstein Discovery usa quatro. Isso reduz muito o risco de overfitting, mas não ajuda se uma coluna já contém a resposta.
