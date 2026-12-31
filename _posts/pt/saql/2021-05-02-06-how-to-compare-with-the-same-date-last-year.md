---
title: Year to date contra a mesma data do ano passado em SAQL
description: Compare este ano até agora com os mesmos dias do ano passado. Deixe o designer escrever os dois filtros de data e mude uma data final em SAQL.
lang: pt
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: Mesma data, ano passado
icon: calendar-check
permalink: "/pt/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: A pergunta por trás do filtro
- at: 1136
  label: Duas colunas em uma compare table
- at: 1165
  label: Este ano até agora
- at: 1181
  label: Clone para o ano passado
- at: 1216
  label: Mude a data final em SAQL
questions:
- q: Por que é enganoso comparar o acumulado do ano com o ano anterior inteiro?
  a: O ano anterior tem doze meses e este ano só tem alguns. As vendas parecem estar caindo mesmo quando crescem.
- q: Como escrever em SAQL o ano passado até o mesmo dia?
  a: Use um intervalo de "1 year ago" até "current day - 1 year". A primeira parte significa o início do ano civil anterior.
snippets:
- title: Este ano até agora e os mesmos dias do ano passado
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'Guia de SAQL: filtros por tempo'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"Estamos à frente do ano passado?" só é uma pergunta justa se os dois lados cobrem o mesmo número de dias. O filtro de data dá este ano até hoje, mas a mesma parte do ano passado precisa de uma pequena mudança.

1. Comece com a soma do valor em uma compare table.
2. Filtre a primeira coluna pela data de fechamento, do ano atual até hoje.
3. Clone e defina o filtro da cópia como o ano anterior. Isso é só um molde.
4. Dê nomes claros às duas colunas.
5. Abra o SAQL e olhe o segundo intervalo de datas. Ele vai de "1 year ago" a "1 year ago", que é o ano passado inteiro.
6. Mude o fim para `current day - 1 year` e rode a consulta.

Datas relativas andam sozinhas, então o gráfico continua certo amanhã.

Nesses intervalos, "1 year ago" representa o ano civil inteiro. Com `current day - 1 year` você obtém o dia exato.
