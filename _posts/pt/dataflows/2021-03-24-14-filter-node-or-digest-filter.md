---
title: Nó filter ou filtro no sfdcDigest em um dataflow?
description: Um filtro no nó sfdcDigest pode tirar linhas de outros datasets. Use um nó filter e saiba definir valores padrão e o deslocamento do ano fiscal.
lang: pt
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Nó filter ou digest
icon: funnel
permalink: "/pt/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: Adicione um nó filter
- at: 1410
  label: O risco de um filtro no digest
- at: 1473
  label: Filtrar na origem de propósito
- at: 1486
  label: Adicione um campo que falta
- at: 1499
  label: Defina o deslocamento do mês fiscal
- at: 1521
  label: Valores padrão para dimensões
questions:
- q: Em que níveis você pode filtrar dados do Salesforce antes de chegarem a um dataset?
  a: No objeto conectado, o que remove as linhas para tudo que o usa, ou em um nó filter, que afeta só aquele ramo do dataflow.
- q: O ano fiscal da empresa começa em outubro. O que você muda?
  a: Defina o fiscal month offset como 9 nos campos de data do dataflow. Use o mesmo deslocamento para todas as datas de um dataset, ou filtros fiscais podem dar resultados errados.
- q: Faltam linhas em um gráfico de barras agrupado por região. Qual pode ser a causa?
  a: Linhas com região nula. Dê à dimensão um valor padrão como N/A, para elas aparecerem como um grupo próprio.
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

O nó digest ainda é onde você configura campos:

- **Campo que falta:** selecione aqui, e ele segue para os próximos nós.
- **Ano fiscal:** abra um campo de data e defina o fiscal month offset (deslocamento do mês fiscal). É o número de meses depois de janeiro, então outubro é 9.
- **Valor padrão:** dê a cada dimensão um padrão como "N/A". Valores vazios podem sumir dos grupos.
- **Multi-select picklist:** marque como multivalor e defina o separador.
