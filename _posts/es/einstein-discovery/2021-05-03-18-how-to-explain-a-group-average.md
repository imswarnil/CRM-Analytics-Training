---
title: "¿Por qué sobrevivieron más mujeres? Explica un promedio"
nav: Explica un grupo
description: 'Abre un grupo y mira qué hace más alto su promedio: el grupo mismo, combinaciones con otros factores, efectos pequeños y una parte sin explicar.'
lang: es
section: einstein-discovery
number: 18
slug: how-to-explain-a-group-average
icon: chart-column-stacked
permalink: "/es/einstein-discovery/how-to-explain-a-group-average/"
video: ihmdSFf7-6Y
start: 767.0
end: 1016.1
moments:
- at: 767
  label: Abre el grupo female
- at: 787
  label: Pregunta por qué le va mejor
- at: 819
  label: De 39% a 74%
- at: 876
  label: Lo que agrega cada factor
- at: 930
  label: Factores que lo bajan
- at: 944
  label: Partes pequeñas y sin explicar
questions:
- q: En un gráfico "why it happened", ¿qué números son reales y cuáles vienen del modelo?
  a: El promedio general y el del grupo se cuentan de los datos. Las barras entre ellos son la estimación del modelo de lo que agrega cada factor.
- q: "¿Debes intentar eliminar del todo la parte sin explicar?"
  a: No. Parte de todo resultado es azar o no se registró. Un modelo que explica todo probablemente memorizó los datos. Una parte grande puede indicar que falta un campo útil.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Las mujeres sobrevivieron en un 74%, mientras el promedio de todos los pasajeros fue 39%. Haz clic en la barra female y pregunta por qué le va mejor. El gráfico camina del primer número al segundo.

- Los dos extremos son hechos, contados de las filas.
- Los pasos intermedios vienen del modelo.
- Ser mujer es lo que más suma, unos 27 puntos.
- Algunas combinaciones restan puntos. La tercera clase baja el resultado, incluso en las mujeres.
- Una barra es **unexplained** (sin explicar).

Esa última barra preocupa a los principiantes, pero es honesta. El modelo dice que no encontró razón para esa parte. Un modelo que tiene respuesta para cada detalle suele haber aprendido de memoria las filas de entrenamiento, y le irá mal con las nuevas.

Si ves las barras pero no el texto, aleja el zoom del navegador. Las explicaciones se cortan en pantallas pequeñas.

Esta vista es para quien construye el modelo. Los usuarios finales reciben una lista corta de razones en el registro.
