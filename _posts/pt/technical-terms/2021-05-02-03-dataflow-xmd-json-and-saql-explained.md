---
title: O que são dataflow, XMD, JSON do dashboard e SAQL
nav: Quatro termos
description: 'Quatro termos técnicos em palavras simples: dataflows e receitas preparam dados, XMD define a aparência dos campos, JSON descreve o dashboard, SAQL consulta.'
lang: pt
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/pt/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: Todo gráfico é um conjunto de instruções
- at: 251
  label: Dataflows e receitas
- at: 266
  label: 'XMD: rótulos, formatos e cores'
- at: 292
  label: JSON do dashboard
- at: 306
  label: SAQL
questions:
- q: O que é XMD no CRM Analytics?
  a: 'Metadados estendidos (extended metadata): um arquivo JSON ligado a um dataset que guarda rótulos de campos, formatos de número, cores e ações. Ele muda a aparência dos dados, não os dados.'
- q: O que é SAQL e você precisa saber?
  a: É a linguagem de consulta por trás de lentes e dashboards. O editor a escreve por você, então você só precisa dela para consultas que o editor não consegue fazer.
snippets:
- title: 'Uma pequena consulta SAQL: valor por estágio'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: visão geral do JSON de dashboard'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: estrutura do arquivo XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
Um gráfico é o resultado de instruções: quais dados, qual filtro, qual grupo, qual medida, qual tipo de gráfico, quais cores. Os termos técnicos são nomes dos lugares onde essas instruções ficam.

- **Dataflows e receitas** levam os dados da origem para um dataset e os mudam no caminho.
- **XMD** (metadados estendidos) pertence a um dataset. Guarda rótulos, formatos de número, cores e ações. Pense nele como a pintura: muda o visual, nunca os valores.
- **JSON do dashboard** é o dashboard escrito como texto. Ele lista todas as consultas e todos os widgets e diz como uns afetam os outros.
- **SAQL** é a linguagem de consulta. Monte um gráfico com cliques e o CRM Analytics escreve o SAQL por você. Você só escreve quando os cliques não bastam.

Os dois primeiros ficam na camada de dados, os dois últimos no dashboard.

No começo, basta saber de qual deles um colega está falando.
