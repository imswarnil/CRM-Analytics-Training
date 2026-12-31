---
title: Pontue muitos registros de uma vez no Model Manager
nav: Pontuação em massa
description: Salvar registros um a um não serve para milhares. Ache o campo de previsão em Setup e deixe o Model Manager pontuar todos os registros abertos.
lang: pt
section: deploy-predictions
number: 12
slug: how-to-score-many-records-at-once
icon: layers
permalink: "/pt/deploy-predictions/how-to-score-many-records-at-once/"
video: yS1hQtdjGr4
start: 2260.0
end: 2473.2
moments:
- at: 2260
  label: O campo novo no Object Manager
- at: 2294
  label: Limpe campos de previsão antigos
- at: 2357
  label: Abra a previsão no Model Manager
- at: 2395
  label: Pontue todos ou só os abertos
- at: 2419
  label: Pontue uma parte com um filtro
- at: 2456
  label: Use o campo em relatórios
questions:
- q: Quando você precisa pontuar todos os registros de novo?
  a: Depois de implantar um modelo novo ou retreinado. Senão os registros antigos mantêm a pontuação do modelo antigo, e um relatório mistura os dois.
- q: Dá para rodar uma previsão em registros finalizados, e por que fazer isso?
  a: Sim, você pode incluí-los em um trabalho de pontuação. Comparar essas pontuações com os resultados conhecidos mostra se o modelo funciona bem, mas lembre que ele pode ter sido treinado nos mesmos registros.
---
A pontuação é um campo personalizado normal. Você o encontra em Setup, no Object Manager, nos campos de Daily Sales. O vídeo menciona um limite de três campos assim por objeto, então apague uma previsão que não usa antes de remover o campo dela. Veja o limite atual na Salesforce Help.

Um campo é gravado quando o registro é salvo. Para milhares de registros existentes, você precisa de um trabalho de pontuação:

1. Abra o Model Manager e escolha a previsão.
2. Clique na opção de pontuar dados.
3. Escolha quais registros: todos, só os que não chegaram ao estado terminal ou uma parte que você filtra.
4. Inicie o trabalho. Ele roda em segundo plano.

No exemplo, só vendas com quantidade abaixo de 500 são pontuadas.

Quando o trabalho termina, o campo funciona como qualquer outro. Use em um relatório ou leve para um dataset e compare os números previstos e reais. Um usuário com 200 negócios abertos pode ordenar por ele.
