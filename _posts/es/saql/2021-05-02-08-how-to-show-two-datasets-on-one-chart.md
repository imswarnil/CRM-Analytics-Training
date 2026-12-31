---
title: Muestra dos datasets en un gráfico con SAQL cogroup
description: Pon el monto de las oportunidades y la cantidad de casos en un gráfico. Carga ambos datasets y relaciónalos por año y mes con cogroup.
lang: es
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: Dos datasets juntos
icon: blend
permalink: "/es/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: Por qué una consulta necesita dos datasets
- at: 1480
  label: Qué hace cogroup
- at: 1537
  label: Ambos datasets en el dashboard
- at: 1578
  label: Oportunidades por mes de cierre
- at: 1628
  label: Casos por mes de cierre
- at: 1669
  label: Reemplaza el texto por la consulta nueva
questions:
- q: "¿Qué hace cogroup en SAQL?"
  a: Agrupa dos o más flujos por un campo común y luego relaciona los grupos. Puedes usar medidas de todos ellos en un resultado.
- q: "¿En qué se diferencia cogroup de un join de base de datos?"
  a: Un join relaciona fila con fila. Cogroup primero agrupa cada flujo y luego relaciona los grupos, así que solo puedes proyectar los campos de la agrupación, más agregados.
- q: "¿Deben tener el mismo nombre los campos de un cogroup?"
  a: No. Necesitan el mismo tipo de dato y la misma cantidad de campos, pero los nombres pueden ser distintos.
snippets:
- title: Monto y casos por mes
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'Guía de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Dos gráficos en un dashboard pueden usar dos datasets sin código. Un gráfico con medidas de ambos necesita SAQL.

El ejemplo muestra la suma de montos de oportunidades y la cantidad de casos de cada mes.

1. Haz una consulta sobre oportunidades, agrupada por fecha de cierre, año y mes.
2. Haz una consulta sobre casos, agrupada de la misma forma. Ambos datasets deben estar en el dashboard antes de que una consulta los use juntos.
3. Abre el SAQL de una consulta y reemplaza el texto por la versión combinada.
4. Ejecútala y elige un gráfico combo.

`cogroup` agrupa primero cada dataset y luego relaciona los grupos. Puedes mostrar los campos por los que agrupaste y cualquier suma o conteo. Un campo que no está en la agrupación ya no está disponible.

Revisa los nombres. La fecha en oportunidades es `CloseDate` y en casos es `ClosedDate`. Una letra decide si la consulta corre. El nombre del dataset en `load` es el nombre de API, no la etiqueta.
