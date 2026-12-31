---
title: Previsão no tempo, cluster e pivot em uma receita
nav: Forecast, cluster, pivot
description: Além de fórmulas, uma receita detecta sentimento, preenche valores faltantes, projeta uma medida, agrupa linhas e faz pivot. Veja para que serve cada um.
lang: pt
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/pt/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentimento e valores faltantes
- at: 148
  label: Projete com séries temporais
- at: 176
  label: Agrupe linhas parecidas em clusters
- at: 201
  label: Pivot no nó Aggregate
- at: 214
  label: Onde ler mais
questions:
- q: O que o pivot faz no nó Aggregate?
  a: Ele transforma os valores de um campo em colunas. Por exemplo, cada região ganha a própria coluna com a soma do valor, e continua havendo uma linha por mês.
- q: Para que serve uma transformação de cluster?
  a: Ela coloca linhas parecidas em grupos pelas colunas que você escolhe e escreve o grupo em cada linha. Um uso comum são segmentos de clientes que você não definiu antes.
links:
- title: 'Salesforce Blogger: clustering em três passos'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
Algumas transformações usam machine learning e não precisam de código.

- **Detect Sentiment** lê uma coluna de texto e dá uma nota ou rotula como positivo, negativo ou neutro. Só funciona em inglês.
- **Predict Missing Values** preenche lacunas em uma coluna de texto olhando colunas relacionadas.
- **Time Series Forecasting** adiciona valores futuros de uma medida, como as vendas do próximo trimestre. Você precisa de uma data.
- **Cluster** junta linhas parecidas e escreve o grupo em cada uma. Use para achar segmentos.

**Pivot** é diferente. É uma opção no nó **Aggregate**, chamada **Group Columns**, que transforma os valores de um campo em colunas. Você pode usar até dois campos. Escolha campos com poucos valores, porque cada valor adiciona colunas.

No vídeo, os três últimos ainda estão em piloto. Todos ficaram disponíveis para todos no Summer '21, então você não precisa mais pedir à Salesforce.

Rotule valores previstos com clareza, porque uma projeção é um palpite.
