---
title: 'Treine o modelo: tempo, viés e colunas demais'
nav: Treinar sem viés
description: Poupe tempo com uma primeira execução só de insights, deixe a ferramenta escolher as colunas sem sua opinião e saiba lidar com colunas demais.
lang: pt
section: deploy-predictions
number: 5
slug: how-to-train-the-model
icon: timer
permalink: "/pt/deploy-predictions/how-to-train-the-model/"
video: yS1hQtdjGr4
start: 931.3
end: 1138.7
moments:
- at: 931
  label: 'Objetivo: mais peças, nunca abaixo de zero'
- at: 954
  label: O que o dataset registra
- at: 1006
  label: Só insights para dados grandes
- at: 1057
  label: A execução completa demora mais
- at: 1083
  label: Deixe sua opinião de fora
- at: 1095
  label: Mais de 50 colunas
questions:
- q: Por que é arriscado remover uma coluna porque você acha que ela não importa?
  a: Sua opinião não é evidência, e você pode esconder uma causa real. Deixe a coluna, veja o que o modelo encontra e depois decida com as métricas.
- q: Seu dataset tem 200 colunas. Como você começa?
  a: Use a seleção automática para ter um primeiro conjunto de colunas. Depois revise a lista com alguém que conhece o processo e troque colunas onde a escolha não fizer sentido.
---
As configurações são as mesmas de antes: maximizar a quantidade diária, com valores de zero ou mais. Três dicas poupam tempo e dor de cabeça.

**Comece pequeno quando os dados são grandes.** Uma execução completa pode levar de alguns minutos a uma hora. Na primeira, você muitas vezes acha algo para corrigir e espera de novo. Então escolha só insights, limpe as colunas e faça a execução completa depois. As telas mudaram desde 2021, mas primeiros testes curtos continuam sendo uma boa ideia.

**Não escolha colunas no palpite.** Você pode acreditar que o desconto não tem efeito. Deixe-o e deixe os dados responderem. Sua própria crença também é um viés.

**Cuide do número de colunas.** O vídeo cita um máximo de 50; a lista atual de limites da Salesforce dá só um mínimo de 3. Se você selecionar à mão a partir de 200 colunas, precisa reduzir a lista antes de rodar. Com a opção automática, a ferramenta faz uma primeira seleção, e você corrige depois.

Alguém do negócio ainda deve ler a lista final.
