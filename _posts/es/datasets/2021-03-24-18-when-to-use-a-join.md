---
title: Cuándo usar uniones
nav: Cuándo tiene sentido unir
description: Mantén limpios los datasets base para quienes exploran y usa uniones para dashboards fijos o pasos intermedios. Cómo elegir y qué documentar.
lang: es
section: datasets
number: 18
slug: when-to-use-a-join
icon: scale
permalink: "/es/datasets/when-to-use-a-join/"
video: y75FIZalPHU
start: 1951.1
end: 2213.7
moments:
- at: 1951
  label: Dos temas en un dashboard
- at: 1973
  label: Datasets base para quienes exploran
- at: 2028
  label: Una fila por caso para predicciones
- at: 2058
  label: Dónde encajan los datasets unidos
- at: 2126
  label: Datasets muy grandes
- at: 2183
  label: Documenta lo que se repite
questions:
- q: "¿Cómo muestras oportunidades y casos en un dashboard sin unirlos?"
  a: Mantén dos datasets y usa conexiones de datos para que un filtro en uno filtre también el otro. También puedes enlazar a un dashboard de casos aparte o mezclarlos en SAQL.
- q: "¿Por qué Einstein Discovery necesita una fila por resultado?"
  a: El modelo aprende de cada fila como un ejemplo. Si una oportunidad aparece varias veces, cuenta más que las otras y los resultados quedan sesgados.
---
Pregunta primero quién usará el resultado.

**Conserva una fila por registro** cuando la gente explora los datos o cuando varios equipos comparten el dataset. Si un dashboard necesita un segundo tema, conecta ahí los dos datasets, enlaza a otro dashboard o mézclalos en SAQL.

Einstein Discovery necesita lo mismo. Para predecir si una venta se cierra, cada venta debe ser una fila.

**Usa un dataset unido** cuando:

- es un paso intermedio que después vas a agregar
- responde una pregunta especial, como todas las cuentas y todas las oportunidades juntas
- el dashboard es fijo y quien lo crea sabe qué medidas se repiten
- un dataset grande hace las consultas más simples de lo que serían varios

En esos casos, considera desactivar la exploración para quienes solo ven, así nadie suma por accidente un monto repetido.

Describe siempre un dataset unido: qué se unió, qué es una fila y qué medidas necesitan un promedio.
