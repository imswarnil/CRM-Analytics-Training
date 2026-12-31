---
title: Nó filter no dataflow ou filtro no sfdcDigest?
description: Um filtro no nó sfdcDigest pode tirar linhas de outros datasets também. Veja quando usar um nó filter e quando filtrar o objeto de origem.
lang: pt
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Nó filter ou digest
icon: funnel
permalink: "/pt/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Adicione um nó filter
- at: 1410
  label: O risco de um filtro no digest
- at: 1473
  label: Filtrar na origem de propósito
questions:
- q: Em que níveis você pode filtrar dados do Salesforce antes de chegarem a um dataset?
  a: No objeto conectado, o que remove as linhas para tudo que o usa, ou em um nó filter, que afeta só aquele ramo do dataflow.
- q: Por que um filtro no nó sfdcDigest pode surpreender outra equipe?
  a: A sincronização de dados pode alimentar vários dataflows com um mesmo objeto sincronizado. Um filtro colocado ali pode remover linhas que outro dataset precisa.
snippets:
- title: Nó filter com SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: extraia dados do Salesforce para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
O nó sfdcDigest tem uma caixa para condições de filtro. Cuidado com ela. Com a sincronização de dados, vários dataflows podem dividir um objeto sincronizado. Se você limitar as oportunidades a este ano para o seu dataset, outra equipe que precisa de todos os anos pode perder linhas sem saber por quê.

Uma regra simples:

- Para filtrar **um dataset**, adicione um nó filter depois do digest.
- Para deixar linhas fora de **todos os datasets**, filtre o objeto conectado nas configurações de sincronização. Faça isso de propósito e avise os outros.
