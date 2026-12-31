---
title: 'SAQL timeseries: pronostica los próximos seis meses'
description: Pronostica una medida desde su historia. Aprende qué significan length, seasonality y el intervalo de predicción, y por qué los huecos son un problema.
lang: es
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Pronóstico
icon: chart-spline
permalink: "/es/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: Pronóstico en tabla comparativa o SAQL
- at: 1150
  label: Qué hace la función
- at: 1178
  label: 'length: qué tan lejos'
- at: 1192
  label: 'seasonality: un patrón que se repite'
- at: 1230
  label: Intervalo de predicción
- at: 1267
  label: Oculta parte de la historia
questions:
- q: "¿Qué significa seasonality=12 en datos mensuales?"
  a: El patrón se repite cada doce meses, así que es un ciclo anual. Con trimestres usarías 4. Cero significa sin estacionalidad.
- q: "¿Qué te da un intervalo de predicción de 95?"
  a: Dos columnas extra, un límite superior y uno inferior alrededor del pronóstico. Una banda ancha te dice que el pronóstico es incierto.
- q: "¿Cuánta historia necesita un pronóstico estacional?"
  a: Al menos dos ciclos completos. En datos mensuales con un patrón anual, son 24 meses.
snippets:
- title: Seis meses adelante con una banda de 95%
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'Guía de SAQL: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` estudia los valores pasados de una medida y continúa la línea. Puedes configurarlo en una tabla comparativa, así que rara vez hace falta escribirlo a mano. Igual ayuda conocer los ajustes.

- **length**: cuántos períodos pronosticar. Con datos mensuales, 6 significa seis meses.
- **seasonality**: cuántos períodos tarda un patrón en repetirse. Datos mensuales con patrón anual tienen 12. Usa 0 si no hay patrón, u omítelo y deja que la función elija.
- **predictionInterval**: 80 o 95. Agrega un límite superior y uno inferior.

Las fechas no deben tener huecos. Si falta un mes, agrégalo primero con `fill`.

Si el mes actual no ha terminado, pon `ignoreLast` en true. Si no, medio mes parece una caída repentina.

La función usa toda la historia. Para mostrar solo los meses recientes, filtra después del pronóstico, no antes.

El pronóstico completo necesita una licencia CRM Analytics Growth o Plus. Sin ella obtienes un solo período.
