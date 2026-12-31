---
title: Año hasta hoy vs la misma fecha del año pasado en SAQL
description: Compara lo que va del año con los mismos días del año pasado. Deja que el diseñador escriba ambos filtros y cambia una fecha final en SAQL.
lang: es
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: Misma fecha, año antes
icon: calendar-check
permalink: "/es/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: La pregunta detrás del filtro
- at: 1136
  label: Dos columnas en una tabla comparativa
- at: 1165
  label: Este año hasta ahora
- at: 1181
  label: Clónalo para el año pasado
- at: 1216
  label: Cambia la fecha final en SAQL
questions:
- q: "¿Por qué engaña comparar lo que va del año con todo el año anterior?"
  a: El año anterior tiene doce meses y este solo algunos. Las ventas parecen caer aunque estén creciendo.
- q: "¿Cómo escribes en SAQL el año pasado hasta el mismo día?"
  a: Usa un rango de "1 year ago" a "current day - 1 year". La primera parte significa el inicio del año calendario anterior.
snippets:
- title: Este año hasta hoy y los mismos días del año pasado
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
- title: 'Guía de SAQL: filtros por tiempo'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
"¿Vamos mejor que el año pasado?" es una pregunta justa solo si ambos lados cubren la misma cantidad de días. El filtro de fecha puede darte este año hasta hoy, pero la misma parte del año pasado necesita un pequeño cambio.

1. Empieza con la suma del monto en una tabla comparativa.
2. Filtra la primera columna por fecha de cierre, del año actual hasta hoy.
3. Clónala y pon el filtro de la copia en el año anterior. Es solo un patrón.
4. Da nombres claros a ambas columnas.
5. Abre SAQL y mira el segundo rango de fechas. Va de "1 year ago" a "1 year ago", que es todo el año pasado.
6. Cambia el final a `current day - 1 year` y ejecuta la consulta.

Las fechas relativas avanzan solas, así que el gráfico seguirá correcto mañana.

En estos rangos, "1 year ago" representa todo el año calendario. Con `current day - 1 year` obtienes el día exacto.
