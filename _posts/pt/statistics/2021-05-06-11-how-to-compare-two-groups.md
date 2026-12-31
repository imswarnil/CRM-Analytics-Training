---
title: '"What is the difference": compare dois grupos em uma história'
nav: Comparar dois grupos
description: Compare novembro com dezembro, ou um grupo de teste com um de controle, e veja que parte da diferença sobra depois de tirar outros fatores.
lang: pt
section: statistics
number: 11
slug: how-to-compare-two-groups
icon: scale
permalink: "/pt/statistics/how-to-compare-two-groups/"
video: o2_2j4X1KQI
start: 279.9
end: 389.7
moments:
- at: 279
  label: Dezembro é menor que novembro
- at: 292
  label: Pergunte pela diferença
- at: 308
  label: Cupons e displays explicam parte
- at: 337
  label: Use em um teste A/B
- at: 351
  label: A regressão por trás do gráfico
questions:
- q: Por que não comparar as médias simples de um grupo de teste e um de controle?
  a: Se os grupos diferem em outras coisas, como região ou produto, a diferença simples mistura isso com o efeito do teste. Uma regressão separa, mas só para as colunas que você tem.
- q: Qual é a diferença entre "why it happened" e "what is the difference"?
  a: O primeiro compara um grupo com a média geral. O segundo compara entre si dois grupos que você escolhe.
---
Novembro é o melhor mês e dezembro é mais baixo. Para saber por quê, peça a diferença entre os dois meses.

Você recebe outra cascata. Desta vez ela começa em um mês e termina no outro. Duas barras se destacam: cupons e promoções display funcionam menos em dezembro. Há também uma barra de -67 unidades para o próprio mês. Então, mesmo com as mesmas promoções, dezembro venderia menos.

Essa visão também é útil em um teste A/B. Pegue um grupo que viu a oferta nova e um que não viu e compare. A barra do próprio grupo é o efeito da oferta, depois de considerar as outras colunas. Se um grupo tinha mais clientes de uma cidade forte, essa parte vai para uma barra própria.

Ela só consegue corrigir pelas colunas que estão nos dados. Uma boa divisão aleatória continua sendo o melhor começo.

Por trás desses gráficos há um modelo de regressão. Não o simples da escola, mas uma versão que lida com muitas colunas e pares de colunas.
