---
title: "Arquitetura do CRM Analytics: fluxo dos dados"
description: "Os dados vêm de objetos do Salesforce, conectores, CSV ou API, são preparados e alimentam datasets e dashboards. Conexões ao vivo dispensam a cópia."
lang: pt
section: crm-analytics-basics
number: 3
slug: architecture
nav: "Arquitetura"
icon: network
permalink: /pt/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Formas de trazer dados"
  - at: 581
    label: "Conexões ao vivo e de saída"
  - at: 628
    label: "Por que não deixa sua org lenta"
questions:
  - q: "Como os dados entram no CRM Analytics?"
    a: "Pela conexão local do Salesforce, por conectores com outras nuvens, pelo upload de um CSV ou pela External Data API, que ferramentas de ETL também podem usar."
  - q: "O que é um dataset ao vivo (live dataset)?"
    a: "Um dataset ao vivo consulta diretamente uma fonte externa, como o Snowflake, sem copiar as linhas. Use quando os dados são grandes demais para copiar ou precisam estar atualizados."
---
O CRM Analytics fica ao lado da sua org do Salesforce, na mesma nuvem. Os dados podem chegar de várias formas:

- A conexão local, que já vem pronta, lê objetos padrão e personalizados do Salesforce.
- Conectores leem outras nuvens da Salesforce e outros sistemas em nuvem.
- Você pode enviar um arquivo CSV.
- Uma ferramenta de ETL, ou seu próprio código com a API, pode enviar os dados.

Os dados chegam a uma camada de preparação. Ali você junta fontes, adiciona campos calculados e salva datasets. Dashboards, histórias e previsões são construídos sobre esses datasets.

Copiar não é a única opção. Uma conexão ao vivo consulta uma fonte como o Snowflake onde ela está, sem guardar as linhas. Uma conexão de saída faz o contrário e envia dados já preparados, por exemplo para o Amazon S3 ou o Snowflake.

Muita gente teme que consultas pesadas deixem o Salesforce lento. Isso não acontece, porque o Analytics roda em hardware próprio, separado do banco de dados que guarda seus registros.
