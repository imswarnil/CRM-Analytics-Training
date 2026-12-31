---
title: Dois datasets em um gráfico com SAQL cogroup
description: Coloque o valor das oportunidades e o número de casos em um gráfico. Carregue os dois datasets e faça a correspondência por ano e mês com cogroup.
lang: pt
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: Dois datasets, 1 gráfico
icon: blend
permalink: "/pt/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: Por que uma consulta precisa de dois datasets
- at: 1480
  label: O que o cogroup faz
- at: 1537
  label: Os dois datasets no dashboard
- at: 1578
  label: Oportunidades por mês de fechamento
- at: 1628
  label: Casos por mês de fechamento
- at: 1669
  label: Troque o texto pela consulta nova
questions:
- q: O que o cogroup faz em SAQL?
  a: Agrupa dois ou mais fluxos por um campo comum e depois faz a correspondência dos grupos. Você pode usar medidas de todos em um resultado.
- q: Em que o cogroup difere de um join de banco de dados?
  a: Um join combina linha com linha. O cogroup primeiro agrupa cada fluxo e depois combina os grupos, então você só projeta os campos pelos quais agrupou, mais agregados.
- q: Os campos de um cogroup precisam ter o mesmo nome?
  a: Não. Precisam do mesmo tipo de dado e do mesmo número de campos, mas os nomes podem ser diferentes.
snippets:
- title: Valor e casos por mês
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'Guia de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Dois gráficos em um dashboard podem usar dois datasets sem código. Um gráfico com medidas dos dois precisa de SAQL.

O exemplo mostra a soma dos valores das oportunidades e o número de casos de cada mês.

1. Faça uma consulta em oportunidades, agrupada por data de fechamento, ano e mês.
2. Faça uma consulta em casos, agrupada do mesmo jeito. Os dois datasets precisam estar no dashboard antes que uma consulta use os dois juntos.
3. Abra o SAQL de uma consulta e troque o texto pela versão combinada.
4. Rode e escolha um gráfico combinado (combo).

O `cogroup` agrupa cada dataset primeiro e depois combina os grupos. Você pode mostrar os campos pelos quais agrupou e qualquer soma ou contagem. Um campo que não está no agrupamento não fica mais disponível.

Confira os nomes. A data em oportunidades é `CloseDate`, e em casos é `ClosedDate`. Uma letra decide se a consulta roda. O nome do dataset no `load` é o nome de API, não o rótulo.
