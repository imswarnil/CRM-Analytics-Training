---
title: Onde o dataflow se encaixa
description: Um dataset pode vir de um relatório, da sincronização, de um CSV ou de uma API. Veja onde o dataflow fica e por que a ordem dos agendamentos importa.
lang: pt
section: dataflows
number: 1
slug: where-a-dataflow-fits
nav: Onde entra o dataflow
icon: map
permalink: "/pt/dataflows/where-a-dataflow-fits/"
video: fiVVRLc58Yw
start: 23.0
end: 204.8
moments:
- at: 23
  label: O mapa de todas as fontes de dados
- at: 84
  label: Sincronização e objetos conectados
- at: 125
  label: Arquivos CSV e envios por API
- at: 149
  label: Receita ou dataflow depois da carga
- at: 191
  label: Três agendamentos para manter em ordem
questions:
- q: A sincronização, um dataflow e uma receita rodam toda noite. Em que ordem devem rodar?
  a: Primeiro a sincronização, depois o dataflow ou a receita que lê os objetos sincronizados, depois o que lê os datasets que eles criam. Se a ordem estiver errada, o trabalho termina sem erro, mas trabalha com dados de ontem.
- q: Todo dataset vem de um dataflow ou de uma receita?
  a: Não. Um envio de CSV, um relatório do Salesforce com tendência e a External Data API podem criar um dataset diretamente.
links:
- title: 'Trailhead: extraia dados do Salesforce para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Os dados podem chegar a um dataset por quatro caminhos comuns:

- Um relatório do Salesforce com tendência em um agendamento. Ele grava direto em um dataset.
- Objetos do Salesforce, ou sistemas externos com um conector. A sincronização de dados os copia primeiro, depois um dataflow ou uma receita lê a cópia.
- Um arquivo CSV que você envia à mão.
- Uma ferramenta de ETL ou seu próprio código que manda dados pela API.

Quando os dados estão dentro, uma receita ou um dataflow pode combiná-los. Um dataflow também pode adicionar campos enquanto o dataset é criado.

A parte que as pessoas esquecem é o horário. Sincronização, dataflows e receitas têm cada um o próprio agendamento. Se um dataflow começa antes de a sincronização terminar, nada falha, mas os usuários veem números antigos. Deixe tempo suficiente entre eles ou agende um trabalho para começar quando o anterior terminar.

Em trabalhos novos, olhe primeiro as receitas. Muitas orgs ainda rodam dataflows, então você precisa saber ler e corrigir.
