---
title: 'SAQL timeseries: projete os próximos seis meses'
description: Projete uma medida a partir do histórico. Veja o que significam length, seasonality e intervalo de previsão, e por que lacunas nas datas são problema.
lang: pt
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Projeção
icon: chart-spline
permalink: "/pt/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: Projeção em compare table ou SAQL
- at: 1150
  label: O que a função faz
- at: 1178
  label: 'length: quão longe'
- at: 1192
  label: 'seasonality: um padrão que se repete'
- at: 1230
  label: Intervalo de previsão
- at: 1267
  label: Esconda parte do histórico
questions:
- q: O que significa seasonality=12 em dados mensais?
  a: O padrão se repete a cada doze meses, então é um ciclo anual. Com trimestres você usaria 4. Zero significa sem sazonalidade.
- q: O que um intervalo de previsão de 95 dá?
  a: Duas colunas extras, um limite superior e um inferior em volta da projeção. Uma faixa larga diz que a projeção é incerta.
- q: De quanto histórico uma projeção sazonal precisa?
  a: Pelo menos dois ciclos completos. Em dados mensais com padrão anual, são 24 meses.
snippets:
- title: Seis meses à frente com faixa de 95%
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'Guia de SAQL: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
O `timeseries` estuda os valores passados de uma medida e continua a linha. Dá para configurar em uma compare table, então raramente é preciso escrever à mão. Ainda ajuda conhecer as opções.

- **length**: quantos períodos projetar. Com dados mensais, 6 significa seis meses.
- **seasonality**: quantos períodos um padrão leva para se repetir. Dados mensais com padrão anual têm 12. Use 0 para nenhum padrão, ou deixe de fora e a função escolhe.
- **predictionInterval**: 80 ou 95. Adiciona um limite superior e um inferior.

As datas não podem ter lacunas. Se faltar um mês, adicione com `fill` antes.

Se o mês atual não terminou, defina `ignoreLast` como true. Senão, meio mês parece uma queda repentina.

A função usa o histórico inteiro. Para mostrar só os meses recentes, filtre depois da projeção, não antes.

A projeção completa precisa de uma licença CRM Analytics Growth ou Plus. Sem ela, você recebe um único período.
