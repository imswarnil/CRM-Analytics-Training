---
title: "Como ler uma história do Einstein Discovery"
description: "Abra uma história pronta, veja quais fatores pesam mais, teste uma previsão hipotética e confira a qualidade do modelo com R², MAE e RMSE."
lang: pt
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: "Como ler uma história"
icon: book-open
permalink: /pt/basics/how-to-read-an-einstein-discovery-story/
video: "aPwndqsmaGk"
start: 1362
end: 1504
moments:
  - at: 1396
    label: "Encontre o fator mais forte"
  - at: 1442
    label: "Teste uma previsão hipotética"
  - at: 1457
    label: "Confira a qualidade do modelo"
questions:
  - q: "O que o R² diz sobre um modelo?"
    a: "Quanto da variação de um número o modelo explica, de 0 a 1. Quanto maior, melhor, mas um valor muito perto de 1 pode indicar que um campo entrega a resposta."
  - q: "O que é vazamento de dados (data leakage)?"
    a: "É usar um campo preenchido só depois que o resultado é conhecido, como o motivo da perda. O modelo parece preciso nos testes, mas falha com registros novos, então deixe esse campo de fora."
links:
  - title: "Trailhead: criar um modelo"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Uma história é construída sobre um dataset e um objetivo. No exemplo, o objetivo é ter a maior quantidade vendida por dia.

Leia nesta ordem:

1. Comece pelo fator mais forte. Aqui a cidade tem um efeito grande, e o mês também importa.
2. Leia as melhorias recomendadas.
3. Teste uma previsão hipotética. Escolha uma cidade, um mês e um item, e veja a quantidade que o modelo espera.
4. Confira a qualidade. O R² mostra quanto da variação o modelo explica. MAE e RMSE mostram o quanto as previsões erram, na unidade do objetivo. A validação cruzada testa se o resultado se mantém em partes diferentes dos dados.
5. Implante o modelo quando estiver satisfeito com ele.

Esta tela é para quem constrói o modelo, não para a equipe de vendas. Os usuários finais só veem a previsão pronta. Uma relação forte entre um campo e o resultado não prova que um causa o outro.
