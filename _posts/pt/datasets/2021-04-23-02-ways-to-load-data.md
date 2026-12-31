---
title: Formas de carregar dados
nav: Formas de carregar
description: Compare sincronização, relatórios do Salesforce com tendência, CSV, ferramentas de ETL e conexões de saída e veja o caminho certo para cada dado.
lang: pt
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/pt/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: O panorama dos dados
- at: 164
  label: Tendência de um relatório
- at: 239
  label: A sincronização como área de preparo
- at: 278
  label: Criador de datasets e receitas
- at: 307
  label: Ferramentas de ETL e a API
- at: 338
  label: Envie dados para fora de novo
questions:
- q: Qual é a vantagem da sincronização incremental?
  a: Ela traz só os registros que mudaram desde a última sincronização, então os trabalhos terminam mais rápido e podem rodar mais vezes que uma recarga completa.
- q: Como um usuário pode guardar o histórico de um relatório do Salesforce sem criar uma receita?
  a: Com a opção de tendência de um relatório no Analytics. Ela roda o relatório em um agendamento e soma cada resultado a um dataset. É simples, mas dá pouco controle sobre os dados.
- q: O CRM Analytics pode enviar dados para outros sistemas?
  a: Sim. Uma receita pode gravar o resultado em uma conexão de saída, como Snowflake ou Amazon S3, e não só em um dataset.
links:
- title: 'Trailhead: extraia dados externos para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
Os dados podem chegar a um dataset por vários caminhos:

- A **sincronização de dados** copia objetos do Salesforce, ou tabelas de outras nuvens, para uma área de preparo. Cada objeto fica separado ali. Depois uma receita ou um dataflow os combina em um dataset.
- A **tendência de um relatório** roda um relatório existente do Salesforce todo dia, semana ou mês e guarda cada resultado. Precisa de uma permissão própria.
- O **envio de CSV** é uma carga manual, feita uma vez.
- **Ferramentas de ETL e a API** mandam dados direto para um dataset a partir de sistemas que você gerencia em outro lugar.

Também funciona no sentido contrário. Conexões de saída permitem enviar dados preparados para lugares como Snowflake ou Amazon S3.

A sincronização é o caminho que você mais vai usar. Ela pode rodar muitas vezes, e a incremental busca só o que mudou. Relatórios com tendência são práticos se você já vive em relatórios, mas dão pouco controle.

Guarde a ordem: primeiro a sincronização, depois a receita ou o dataflow. Se a receita rodar antes de a sincronização terminar, seu dataset novo é feito de registros antigos.
