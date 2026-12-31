---
title: "¿Qué es Einstein Discovery?"
description: "Einstein Discovery encuentra qué influye en un resultado de un dataset, crea un modelo y muestra a los usuarios una predicción con sus razones."
lang: es
section: crm-analytics-basics
number: 6
slug: einstein-discovery
nav: "Einstein Discovery"
icon: sparkles
permalink: /es/crm-analytics-basics/einstein-discovery/
video: "aPwndqsmaGk"
start: 861
end: 989
moments:
  - at: 861
    label: "Qué te dice una historia"
  - at: 889
    label: "Implementa un modelo como predicción"
  - at: 939
    label: "Insights en informes estándar"
questions:
  - q: "¿Cuál es la diferencia entre una historia y una predicción?"
    a: "Una historia explica qué influyó en un resultado en datos pasados. Un modelo implementado usa esos patrones para puntuar registros nuevos y muestra las razones principales de cada puntuación."
  - q: "¿Qué tipos de resultado puede predecir Einstein Discovery?"
    a: "Un número, como el valor de una venta. Uno de dos resultados, como ganada o perdida. O una de varias categorías."
links:
  - title: "Trailhead: funciones e insights de Einstein Discovery"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-quick-look/meet-einstein-discovery
---
La tercera capa es la inteligencia, y su herramienta es Einstein Discovery. El trabajo sigue este orden:

1. Crea una **historia** sobre un dataset. Muestra qué factores influyen más en un resultado y los explica.
2. Revisa el **modelo** detrás de la historia. Si pides predicciones, toda historia tiene uno.
3. **Impleméntalo** como predicción. Los usuarios ven una puntuación, las razones y una acción sugerida, sin la estadística.
4. **Monitoréalo**. Observa cuántas predicciones se ejecutan, si hay alertas y si la precisión está bajando.

También hay una versión para los informes normales de Salesforce. Con el permiso correcto, un usuario presiona un botón en un informe y obtiene tendencias y diferencias, incluida una comparación con la última vez que se ejecutó.

Desde entonces, Salesforce cambió el nombre de las historias a modelos, así que las pantallas nuevas pueden decir "modelo" donde el video dice "historia". El error habitual es quedarse en el paso 3: un modelo que nadie vigila empeora sin que nadie lo note.
