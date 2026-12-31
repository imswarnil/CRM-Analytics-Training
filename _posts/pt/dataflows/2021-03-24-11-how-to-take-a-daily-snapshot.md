---
title: Snapshot diário de um dataset com um dataflow
description: O Salesforce mostra só os valores de hoje. Use um dataflow separado e agendado que anexa o dataset diário a um histórico, para analisar tendências.
lang: pt
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: Snapshots diários
icon: camera
permalink: "/pt/dataflows/how-to-take-a-daily-snapshot/"
video: RMf50gmKnng
start: 579.1
end: 926.1
moments:
- at: 579
  label: A ideia e a opção mais fácil
- at: 624
  label: Por que usar um dataflow separado
- at: 667
  label: 'Primeira execução: copie o dataset'
- at: 771
  label: Carregue o dataset de histórico
- at: 799
  label: Anexe as linhas de hoje ao histórico
- at: 839
  label: Atualize, agende, não execute
- at: 909
  label: O app modelo de snapshots
questions:
- q: Como mostrar como estava o pipeline no primeiro dia de cada mês?
  a: Salve um snapshot do pipeline em um agendamento, com a data em cada linha, e anexe a um dataset de histórico. Depois agrupe o gráfico pela data do snapshot.
- q: Por que um dataflow de snapshot deve ser separado do principal?
  a: O principal pode rodar muitas vezes por dia, e cada execução somaria mais uma cópia. Um separado roda só com a frequência em que você quer um snapshot.
- q: Que risco você observa em snapshots diários?
  a: A quantidade de linhas. Um dataset de 100.000 linhas salvo todo dia vira mais de 36 milhões de linhas em um ano. Mantenha só os campos e linhas necessários ou salve por semana.
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Um dataset é substituído a cada execução, então o ontem se foi. Para ver uma tendência, você precisa salvar uma cópia por dia.

**Configure uma vez**
1. Crie um dataflow novo só para snapshots.
2. Carregue o dataset diário com um nó edgemart e registre com um nome novo, como "Pipeline Trended". Execute. Isso cria o dataset de histórico.

**Depois mude**
3. Adicione um segundo nó edgemart que carrega o dataset de histórico.
4. Faça append das linhas diárias ao histórico.
5. Aponte o nó register para o append, para o resultado ser salvo por cima do histórico.
6. Atualize e agende. Não execute agora, ou o dia de hoje é salvo duas vezes.

O histórico cresce uma cópia inteira a cada vez.

Adicione um campo de data do snapshot às linhas diárias. Sem ele, você não consegue separar as cópias.

Há também um app modelo de snapshot em Create App que monta isso para você. Teste primeiro.
