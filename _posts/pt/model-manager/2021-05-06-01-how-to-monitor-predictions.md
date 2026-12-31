---
title: 'Model Manager: monitore as previsões implantadas'
nav: Monitorar previsões
description: O Model Manager lista cada previsão implantada do Einstein Discovery, seus modelos ativos, quantas pontuações fez e os alertas sobre os dados.
lang: pt
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: "/pt/model-manager/how-to-monitor-predictions/"
video: CMAFDfxLQLc
start: 3.7
end: 130.2
moments:
- at: 3
  label: Por que previsões precisam de atenção
- at: 27
  label: Previsões e os modelos dentro delas
- at: 52
  label: Alertas sobre os dados
- at: 66
  label: O modelo de precisão
questions:
- q: Qual é a diferença entre um modelo e uma definição de previsão?
  a: Um modelo é o resultado treinado de uma análise. A definição de previsão é o contêiner implantado que o Salesforce chama, e pode ter vários modelos, cada um para seu segmento de registros.
- q: Por que um modelo pode piorar depois de entrar no ar, se ninguém mudou nada nele?
  a: 'O negócio segue em frente: surgem produtos, preços ou tipos de cliente que não estavam nos dados de treino. Isso se chama drift, e se corrige retreinando com dados recentes.'
links:
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
- title: Gerenciar modelos do Einstein Discovery no mundo real
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
Implantar uma previsão não é o fim do trabalho. Alguém precisa conferir se ela continua dando boas respostas, e o lugar para isso é o Model Manager. Abra o Analytics Studio e olhe perto do fim do menu à esquerda.

A lista mostra cada previsão implantada e os modelos dentro dela. Três coisas merecem um olhar regular:

- **Active models** (modelos ativos). Uma previsão pode usar um modelo ou vários.
- **Total predictions** (total de previsões). Conta execuções de pontuação, não registros. Um registro pontuado três vezes conta três vezes.
- **Warnings** (alertas). Eles apontam colunas faltando ou valores que o modelo nunca viu no treino.

Muitos problemas podem ser corrigidos aqui, editando as configurações, sem implantar de novo.

Você também pode criar um dashboard de precisão a partir de um modelo pronto (template). Ele compara o que foi previsto com o que realmente aconteceu, quando um registro é finalizado. Se a precisão cair abaixo do que você precisa, volte aos dados e ao modelo.
