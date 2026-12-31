---
title: Pronostica, agrupa en clústeres y pivotea en una receta
nav: Pronóstico y pivot
description: Además de fórmulas, una receta puede detectar sentimiento, llenar valores faltantes, pronosticar una medida, crear clústeres y pivotear. Mira para qué.
lang: es
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/es/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentimiento y valores faltantes
- at: 148
  label: Pronostica con series de tiempo
- at: 176
  label: Agrupa filas parecidas
- at: 201
  label: Pivot en el nodo Aggregate
- at: 214
  label: Dónde leer más
questions:
- q: "¿Qué hace el pivot en el nodo Aggregate?"
  a: Convierte los valores de un campo en columnas. Por ejemplo, cada región recibe su columna con la suma del monto, y sigue habiendo una fila por mes.
- q: "¿Para qué sirve una transformación cluster?"
  a: Pone filas parecidas en grupos según las columnas que elijas y escribe el grupo en cada fila. Un uso común son segmentos de clientes que no definiste de antemano.
links:
- title: 'Salesforce Blogger: clustering en tres pasos'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
Algunas transformaciones usan machine learning y no necesitan código.

- **Detect Sentiment** lee una columna de texto y la puntúa, o la etiqueta como positiva, negativa o neutral. Solo admite inglés.
- **Predict Missing Values** llena huecos en una columna de texto mirando columnas relacionadas.
- **Time Series Forecasting** agrega valores futuros de una medida, como las ventas del próximo trimestre. Necesitas una fecha.
- **Cluster** junta filas parecidas y escribe el grupo en cada una. Úsalo para encontrar segmentos.

**Pivot** es distinto. Es una opción del nodo **Aggregate**, llamada **Group Columns**, y convierte los valores de un campo en columnas. Puedes usar hasta dos campos. Elige campos con pocos valores, porque cada valor agrega columnas.

En el video, los tres últimos todavía estaban en piloto. Todos quedaron disponibles de forma general en Summer '21, así que ya no tienes que pedírselos a Salesforce.

Etiqueta con claridad los valores predichos, porque un pronóstico es una suposición.
