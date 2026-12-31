---
title: Quando você precisa de SAQL?
description: SAQL é a linguagem de consulta por trás de todo gráfico do CRM Analytics. Faça o máximo em uma compare table antes e escreva SAQL só para o que sobrar.
lang: pt
section: saql
number: 1
slug: when-do-you-need-it
nav: Quando escrever SAQL
icon: lightbulb
permalink: "/pt/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: O que é SAQL
- at: 28
  label: Olhe a compare table primeiro
- at: 70
  label: Total acumulado, ranking e variação
- at: 125
  label: Onde a consulta roda
- at: 155
  label: O que as letras significam
questions:
- q: O que você tenta antes de escrever SAQL?
  a: Primeiro um gráfico normal, depois uma compare table com fórmulas e filtros por coluna. Se o valor pertence a linhas individuais e muitos dashboards precisam dele, crie na receita.
- q: Onde uma consulta SAQL roda?
  a: No mecanismo de consulta do CRM Analytics, quando a lente ou o dashboard pede dados. Ela não muda o dataset.
snippets:
- title: Como é um gráfico de barras simples em SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'Guia de SAQL: escreva sua primeira consulta'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL é a sigla de Salesforce Analytics Query Language. Todo gráfico que você cria clicando vira SAQL em segundo plano. Escrever você mesmo significa mudar esse texto.

Vá passo a passo antes de escrever:

1. Um gráfico normal responde à pergunta?
2. Se não, uma **compare table** responde? Ela tem totais acumulados, rankings, variação em relação ao período anterior, janelas móveis e um filtro separado para cada coluna.
3. O valor deveria ser um campo no dataset, criado em uma receita?
4. Se a resposta ainda for não, use SAQL.

Mesmo assim, comece na compare table. Crie as colunas e os filtros que conseguir e abra a visão SAQL depois. Você ganha nomes de campos e filtros de data corretos e só muda a última parte.

Uma consulta roda de novo cada vez que alguém abre ou filtra o dashboard. Um cálculo pesado que é igual para todos é melhor feito uma vez, na carga de dados.
