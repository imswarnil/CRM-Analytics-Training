---
title: "Arquitetura do CRM Analytics: fluxo dos dados"
description: "Os dados vêm de objetos do Salesforce, conectores, CSV ou API, são preparados e alimentam datasets e dashboards. Conexões ao vivo dispensam a cópia."
lang: pt
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /pt/crm-analytics-basics/crm-analytics-architecture/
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
