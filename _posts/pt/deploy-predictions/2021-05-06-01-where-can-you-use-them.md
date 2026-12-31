---
title: Onde usar uma previsão do Einstein Discovery?
nav: Três lugares para usar
description: 'O caminho dos dados até uma previsão implantada e os três destinos possíveis: um objeto do Salesforce, um dataset ou outro sistema via API.'
lang: pt
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: "/pt/deploy-predictions/where-can-you-use-them/"
video: yS1hQtdjGr4
start: 42.9
end: 221.0
moments:
- at: 42
  label: Combine os dados em um dataset
- at: 105
  label: Dê uma olhada antes de treinar
- at: 143
  label: A previsão é um contêiner com nome
- at: 167
  label: Em um registro do Salesforce
- at: 181
  label: Pela API ou em um dataset
- at: 208
  label: Mais que uma pontuação
questions:
- q: Quando você pontuaria um dataset em vez de um objeto do Salesforce?
  a: Quando as pessoas precisam de muitas previsões em um dashboard, quando os dados não estão em um objeto do Salesforce ou quando você quer testar o modelo em silêncio antes de os usuários verem.
- q: O que uma previsão dá além da pontuação?
  a: Os principais motivos da pontuação e mudanças sugeridas nos campos que o usuário pode influenciar. Quanto disso você recebe depende de onde usa a previsão.
links:
- title: 'Trailhead: preveja e melhore resultados'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
O trabalho antes da implantação segue um caminho fixo. Traga dados do Salesforce ou de outro lugar, combine em um dataset, olhe em uma lente e treine um modelo. Você pode acabar com vários, por exemplo um por região ou um para negócios grandes e outro para pequenos.

Para usá-los, você cria uma **previsão** (prediction). Pense nela como uma caixa com um nome. O Salesforce chama a caixa, e os modelos ficam dentro. Você pode trocar um modelo depois sem mudar as páginas que o mostram.

A previsão pode ser usada em três lugares:

1. **Um objeto do Salesforce.** Os usuários veem um cartão na página de registro, e a pontuação pode ser guardada em um campo.
2. **Um dataset.** Um trabalho adiciona a pontuação a cada linha, pronta para os dashboards.
3. **Outro sistema.** Ele envia valores pela API e recebe a previsão.

Decida isso cedo. O lugar define quais campos estão disponíveis quando a pontuação é calculada, e esses são os únicos campos de que seu modelo deve precisar.
