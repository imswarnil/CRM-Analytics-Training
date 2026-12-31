---
title: 'Acurácia, precisão e recall: defina o limiar certo'
nav: Precisão e recall
description: Uma pontuação só vira sim ou não com um limiar. Saiba como acurácia, precisão e recall mudam com ele e qual serve para o seu caso de negócio.
lang: pt
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/pt/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: Três métricas para focar
- at: 156
  label: Um limiar transforma a nota em sim ou não
- at: 169
  label: A matriz de confusão
- at: 196
  label: 'Precisão: não desperdice dinheiro'
- at: 261
  label: 'Recall: não perca uma vitória'
questions:
- q: Quando você se importa mais com precisão que com recall?
  a: Quando um sim errado custa caro, como um brinde caro ou uma visita. Quando um sim perdido é pior, como uma fraude ou um cliente prestes a sair, você quer recall alto.
- q: O que acontece com precisão e recall quando você sobe o limiar?
  a: O recall cai ou fica igual, porque menos registros são marcados como sim. A precisão normalmente sobe, porque só sobram os mais certos.
- q: Por que 95% de acurácia pode ser um resultado ruim?
  a: Se só 5% dos clientes saem, um modelo que sempre diz "fica" tem 95% de acurácia e não encontra ninguém. Confira recall e precisão no grupo raro também.
snippets:
- title: As fórmulas
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Um modelo dá uma pontuação entre 0 e 1. Para agir, você precisa de um sim ou um não, então escolhe um limiar (threshold). Tudo acima dele é sim.

Uma matriz de confusão então conta quatro casos: sim certo, não certo, sim errado e não errado. Três métricas saem dela.

- **Accuracy** (acurácia) é a parte de todas as respostas que estava certa. No exemplo, um limiar de 0,56 dá cerca de 74%.
- **Precision** (precisão) pergunta quantas das suas respostas sim estavam certas. Coloque o limiar muito alto e quase toda escolha é boa, mas você escolhe só cinco negócios. Isso serve para uma campanha cara.
- **Recall** pergunta quantas vitórias reais você encontrou. Coloque o limiar baixo e você pega quase todas, e ainda descarta os negócios sem esperança.

Nenhum ajuste é o melhor para todos. Uma equipe de vendas paga por comissão não vai aceitar uma lista de cinco negócios. Pergunte o que custa mais, um sim errado ou um sim perdido, antes de escolher.

F1, F2 e F0.5 combinam precisão e recall em um número, com pesos diferentes.
