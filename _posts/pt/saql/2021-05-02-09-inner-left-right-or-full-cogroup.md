---
title: 'SAQL cogroup: inner, left, right ou full?'
description: Alguns meses têm negócios e nenhum caso, outros só casos. Escolha o tipo certo de cogroup e use coalesce para nenhum mês perder o nome ou o valor.
lang: pt
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right ou full
icon: git-compare
permalink: "/pt/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: Correspondência por ano e mês
- at: 1754
  label: Um exemplo com meses faltando
- at: 1793
  label: full mantém todos os meses
- at: 1824
  label: As datas projetadas decidem
- at: 1884
  label: Rode e use um gráfico combo
- at: 1946
  label: Dois gráficos podem bastar
questions:
- q: O que você obtém de um cogroup sem left, right ou full?
  a: Um cogroup inner. Só ficam os grupos que existem nos dois fluxos, e os outros saem.
- q: Depois de um full cogroup, algumas linhas não têm mês. Por quê?
  a: Você projetou o mês de um fluxo, e esses grupos só existem no outro. Use coalesce para pegar o mês do fluxo que o tiver.
snippets:
- title: Manter todos os meses dos dois lados
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'Guia de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Os dois datasets raramente têm os mesmos meses. Pense em negócios de janeiro a abril e casos de março a junho. A palavra depois do primeiro campo decide o que fica:

- nada: só março e abril, os meses que os dois têm
- **left**: todos os meses do primeiro dataset
- **right**: todos os meses do segundo dataset
- **full**: todos os seis meses

Depois vem uma segunda escolha que as pessoas esquecem: qual data você mostra. O exemplo usa `full`, mas pega o mês só das oportunidades. Os meses só com casos ficam então sem data própria. Se quiser os seis no eixo, pegue o mês de qualquer lado com `coalesce`.

Uma soma que falta é nula. Se zero for a resposta honesta, use `coalesce` aí também.

Você precisa mesmo de um gráfico só? Dois gráficos, um sobre o outro, contam a mesma história, não precisam de SAQL e cada um pode ter os próprios filtros.
