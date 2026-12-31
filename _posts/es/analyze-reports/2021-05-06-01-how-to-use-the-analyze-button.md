---
title: 'Einstein Discovery para informes: usa el botón Analyze'
nav: Analiza un informe
description: Haz clic en Analyze en un informe de Salesforce para ver qué valores aparecen más o menos de lo esperado, y luego busca y filtra los insights.
lang: es
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/es/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: Cómo se llamaba antes
- at: 28
  label: El botón Analyze
- at: 42
  label: El análisis de ocurrencias
- at: 79
  label: Buscar un valor
- at: 106
  label: Mostrar solo los insights negativos
questions:
- q: "¿Qué necesitas para que el botón Analyze funcione en un informe?"
  a: Una licencia CRM Analytics Plus, el permiso "Can Run Einstein Discovery for Reports" y un informe tabular o de resumen con al menos 2 columnas y 50 filas.
- q: "¿Necesitas un dataset para usar Einstein Discovery for Reports?"
  a: No. Trabaja sobre las filas del propio informe, así que no hace falta sincronizar datos ni crear una receta antes.
- q: "¿Cuáles son los límites de tamaño de un informe que analizas?"
  a: Hasta 50 columnas y 500,000 filas. Deja fuera las columnas de ID y las que tengan más de 100 valores distintos.
links:
- title: 'Trailhead: descubre nuevos insights en informes'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
No necesitas un dataset para obtener insights. Einstein Discovery for Reports, que antes se llamaba Einstein Data Insights, funciona sobre un informe normal de Salesforce.

1. Abre el informe y haz clic en **Analyze**.
2. La primera vez, inicia por sí solo un análisis de ocurrencias.
3. Lee los insights en el panel.

Un análisis de ocurrencias cuenta filas. Te dice qué valores aparecen más o menos de lo que esperarías. En el ejemplo, los accesorios para autos son el grupo de suministros más común. También es más común entre las oportunidades ganadas y en la región del Atlántico Medio.

Para encontrar lo que necesitas, escribe una columna o un valor en el cuadro de búsqueda, o usa el filtro de insights positivos y negativos. En este análisis, negativo no significa malo. Significa que el valor aparece con menos frecuencia que los demás.

Si el botón no aparece, revisa primero la licencia y el permiso. Después revisa el tipo de informe: debe ser tabular o de resumen, con al menos 50 filas.
