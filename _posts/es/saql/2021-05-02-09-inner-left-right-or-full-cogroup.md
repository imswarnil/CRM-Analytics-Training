---
title: 'SAQL cogroup: ¿inner, left, right o full?'
description: Algunos meses tienen ventas sin casos, otros solo casos. Elige el tipo de cogroup y usa coalesce para que ningún mes pierda su nombre o valor.
lang: es
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right o full
icon: git-compare
permalink: "/es/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: Relaciona por año y mes
- at: 1754
  label: Un ejemplo con meses faltantes
- at: 1793
  label: full conserva todos los meses
- at: 1824
  label: Las fechas que proyectas deciden
- at: 1884
  label: Ejecuta y usa un gráfico combo
- at: 1946
  label: Dos gráficos pueden bastar
questions:
- q: "¿Qué obtienes de un cogroup sin left, right ni full?"
  a: Un cogroup inner. Solo quedan los grupos que existen en ambos flujos, y los demás se descartan.
- q: Tras un cogroup full, algunas filas no tienen mes. ¿Por qué?
  a: Proyectaste el mes de un solo flujo, y esos grupos solo existen en el otro. Usa coalesce para tomar el mes del flujo que lo tenga.
snippets:
- title: Conserva todos los meses de ambos lados
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'Guía de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Los dos datasets rara vez tienen los mismos meses. Piensa en ventas de enero a abril y casos de marzo a junio. La palabra después del primer campo decide qué conservas:

- nada: solo marzo y abril, los meses que tienen ambos
- **left**: todos los meses del primer dataset
- **right**: todos los meses del segundo dataset
- **full**: los seis meses

Luego viene una segunda decisión que la gente olvida: qué fecha muestras. El ejemplo usa `full`, pero toma el mes solo de las oportunidades. Entonces los meses con solo casos no tienen fecha propia. Si quieres los seis en el eje, toma el mes de cualquiera de los lados con `coalesce`.

Una suma faltante es null. Si cero es la respuesta honesta, usa `coalesce` ahí también.

¿Necesitas un solo gráfico? Dos gráficos, uno encima del otro, cuentan la misma historia, no necesitan SAQL y cada uno puede tener sus propios filtros.
