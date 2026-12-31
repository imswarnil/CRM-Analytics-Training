---
title: Previsões what-if, métricas do modelo e alertas
nav: What-if e qualidade
description: Teste um passageiro com uma previsão what-if, olhe a página de métricas e decida o que fazer quando a ferramenta diz que dois campos são quase iguais.
lang: pt
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/pt/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: Teste um passageiro
- at: 1041
  label: Previsão e melhoria
- at: 1066
  label: A página de métricas
- at: 1117
  label: Coeficientes e limiar
- at: 1173
  label: Classe e tarifa parecem iguais
- at: 1224
  label: Teste as duas versões
questions:
- q: O que é uma análise what-if (e se) no Einstein Discovery?
  a: Você digita valores de um registro imaginário e vê o resultado previsto, os motivos e melhorias possíveis. É um jeito rápido de conferir se o modelo faz sentido.
- q: Dois campos de entrada são muito relacionados. Como decidir qual manter?
  a: Pergunte ao negócio se eles sempre andam juntos mesmo. Depois crie um modelo com cada versão e compare a qualidade. Se os resultados forem próximos, fique com o mais fácil de explicar.
links:
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Antes de confiar no modelo, teste de três formas.

**1. Teste um caso.** Na página de previsões, digite um passageiro: 28 anos, segunda classe, sem parentes a bordo. O modelo espera que essa pessoa morra e mostra o que mudaria isso, como uma tarifa diferente.

**2. Olhe a qualidade.** Como o resultado é sim ou não, você vê AUC, uma matriz de confusão e um limiar que dá para mover. Uma amostra de linhas mostra o previsto e o real lado a lado. Decida com as métricas dos dados completos.

**3. Leia as atualizações recomendadas.** Aqui a ferramenta diz que classe e tarifa são quase a mesma coisa. Isso é sempre verdade? Talvez algumas passagens de primeira classe tenham sido vendidas com desconto. Só os dados não dizem, mas quem vendeu as passagens saberia.

Se ninguém souber, crie uma versão sem um dos campos e compare. Não remova um campo só porque uma mensagem sugere.
