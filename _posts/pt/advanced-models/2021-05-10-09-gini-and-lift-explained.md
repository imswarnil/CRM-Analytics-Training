---
title: Taxa de captura acumulada, lift e Gini explicados
nav: Gini e lift
description: 'Leia o gráfico de captura acumulada: quantas vitórias estão nos negócios mais bem pontuados, como calcular o lift e o que o coeficiente Gini compara.'
lang: pt
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/pt/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: Abra as métricas do modelo
- at: 26
  label: Leia o gráfico de taxa de captura
- at: 40
  label: Da taxa de captura ao lift
- at: 66
  label: 80% das vitórias em 60% dos negócios
- at: 92
  label: O coeficiente Gini
questions:
- q: Os 10% de leads mais bem pontuados têm 25% de todas as vitórias. Qual é o lift?
  a: 2,5, que é 25% dividido por 10%. Um lead desse grupo tem 2,5 vezes mais chance de ganhar que um escolhido ao acaso.
- q: O que significa um coeficiente Gini de 0?
  a: O modelo não ordena os registros melhor que o acaso. Um valor de 1 é uma ordenação perfeita, o que em dados reais normalmente significa que uma coluna entrega a resposta.
snippets:
- title: Lift e taxa de captura
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Quando várias histórias fazem sentido, deixe os números escolherem. Abra o menu no canto superior direito da história e selecione as métricas do modelo.

O primeiro gráfico é a taxa de captura acumulada (cumulative capture rate). Imagine todos os negócios ordenados pela pontuação, os melhores primeiro. O gráfico mostra que parte das vitórias reais você já encontrou a cada passo.

- Os melhores 10% dos negócios têm 25% das vitórias. Divida 25 por 10 e você tem um **lift** de 2,5.
- Os melhores 60% têm quase 80% das vitórias.

Essa segunda linha é fácil de explicar a um gerente de vendas: pule os 40% mais fracos dos negócios e você perde cerca de um quinto das vitórias.

O **coeficiente Gini** transforma o gráfico em um número. Ele mede onde o modelo fica entre uma ordem aleatória e uma ordem perfeita. Um modelo útil fica entre 0 e 1, e quanto maior, melhor.

O Gini só julga a ordem dos registros. Ele não diz qual pontuação deve contar como sim. Para isso você precisa de um limiar (threshold).
