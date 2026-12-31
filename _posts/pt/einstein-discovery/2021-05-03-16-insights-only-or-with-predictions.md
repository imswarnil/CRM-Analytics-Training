---
title: 'Crie uma história: só insights ou com previsões?'
nav: Crie sua primeira história
description: Defina o objetivo, escolha entre só insights e insights com previsões, e saiba por que a opção rápida é melhor na primeira execução em dados largos.
lang: pt
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: "/pt/einstein-discovery/insights-only-or-with-predictions/"
video: ihmdSFf7-6Y
start: 340.5
end: 520.0
moments:
- at: 340
  label: Comece pelo dataset
- at: 356
  label: 'Maximize Survived: Yes'
- at: 373
  label: Dois tipos de história
- at: 415
  label: Por que a primeira execução deve ser curta
- at: 469
  label: O custo de um campo errado
- at: 500
  label: Colunas automáticas ou manuais
questions:
- q: Você filtrou uma lente e depois clicou em Create Story. Quais linhas a história usa?
  a: Todas as linhas do dataset. Os filtros e agrupamentos da lente não são repassados, então defina o filtro na própria história.
- q: Quando você criaria uma história só com insights?
  a: Nas primeiras execuções em um dataset grande com muitas colunas. É mais rápido porque nenhum modelo é criado, e você vê logo quais campos remover.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Você pode começar uma história direto da lente que estava explorando. Um aviso: os filtros e agrupamentos dessa lente não vão junto. A história lê o dataset inteiro.

1. Defina o objetivo: maximizar **Survived** com o valor **Yes**.
2. Escolha o app onde a história é salva.
3. Escolha o tipo. **Insights only** acha as relações nos dados. **Insights and predictions** também cria um modelo e demora mais.
4. Deixe a ferramenta escolher as colunas ou escolha você.
5. Crie a história.

Imagine que você espera meia hora, abre o resultado e vê na hora que um campo não devia estar lá. Removê-lo leva segundos, mas aí você espera de novo. Faça as primeiras rodadas só com insights, limpe as colunas e crie o modelo quando a lista estiver certa.

As telas mudaram desde 2021. Hoje a Salesforce chama isso de criar um modelo, e algumas opções são diferentes, mas as escolhas de objetivo e colunas são as mesmas.
