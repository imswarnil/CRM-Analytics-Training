---
title: Descubre qué influye en la tasa de cierre en un informe de Salesforce
nav: Sube la tasa de cierre
description: Crea un análisis con un objetivo, mira qué columnas pesan más y compara montos y regiones para ver dónde sube o baja la tasa de cierre.
lang: es
section: analyze-reports
number: 2
slug: what-drives-the-win-rate
icon: target
permalink: "/es/analyze-reports/what-drives-the-win-rate/"
video: TAsGCH0nJYM
start: 124.5
end: 254.2
moments:
- at: 124
  label: Crea un análisis nuevo
- at: 136
  label: Qué columnas pueden ser un objetivo
- at: 156
  label: Tasa de cierre promedio y columnas principales
- at: 169
  label: A las ventas pequeñas les va mejor
- at: 193
  label: Compara regiones
questions:
- q: "¿Qué columnas puedes elegir como objetivo de un análisis de informe?"
  a: Un número, o una columna con dos valores como ganada y perdida. Luego eliges si quieres maximizarlo o minimizarlo.
- q: "¿Por qué conviene dejar las oportunidades abiertas fuera de un análisis de tasa de cierre?"
  a: Todavía no tienen resultado. Si cuentan como no ganadas, el promedio queda demasiado bajo y los insights describen ventas sin terminar.
links:
- title: 'Trailhead: descubre nuevos insights en informes'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
El análisis de ocurrencias te dice qué es común. Para saber qué lleva a ganar, crea un segundo análisis.

1. Haz clic en el ícono de inicio del panel y crea un análisis nuevo.
2. Elige la columna, aquí ganada o perdida, y maximízala.
3. Mira el resumen. La tasa de cierre promedio de este informe es de 22.6%.
4. Revisa qué columnas tienen la relación más fuerte con el resultado. Aquí es el monto de la oportunidad.

Haz clic en el monto para ver los detalles. Las ventas pequeñas se ganan más seguido. En las de menos de 5,000 dólares, los mejores resultados se dan cuando la etapa de venta dura entre 11 y 16 días, más o menos, y cuando la venta llega por televentas.

Luego vuelve atrás y elige la región. Midwest está por encima del promedio y Southwest muy por debajo. Haz clic en Southwest para ver qué otras columnas acompañan el resultado débil.

Antes de ejecutarlo, filtra el informe a las oportunidades cerradas. Quita también las columnas que ya dan la respuesta, como la etapa. Si no, el insight principal solo te dirá que las oportunidades cerradas ganadas se ganan.
