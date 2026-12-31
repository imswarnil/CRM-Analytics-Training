---
title: Grafica valores predichos frente a reales en una lente
nav: Predicho vs. real
description: 'Explora el dataset puntuado: lista los mejores artículos de una ciudad y crea un gráfico de dispersión, un punto por registro, para ver dónde falla el modelo.'
lang: es
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/es/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: Lo que puedes hacer con puntuaciones
- at: 638
  label: 'Dos promedios: real y predicho'
- at: 671
  label: Mejores artículos en Boston
- at: 740
  label: Agrupa por registro individual
- at: 780
  label: Cambia a gráfico de dispersión
- at: 824
  label: Dónde se dispersan los puntos
questions:
- q: "¿Cómo creas un gráfico de real frente a predicho en CRM Analytics?"
  a: Abre el dataset puntuado en una lente, agrega el promedio del valor real y del predicho, agrupa por ID o nombre de registro y elige un gráfico de dispersión.
- q: "¿Por qué agrupar por registro en este gráfico y no por ciudad?"
  a: Un promedio por ciudad oculta los errores, porque los valores demasiado altos y demasiado bajos se anulan. Un punto por registro los muestra.
---
El dataset puntuado tiene dos números por registro, la cantidad real y la predicha. Ábrelo en una lente.

**Una lista para planear.** Filtra por Boston, agrupa por artículo y ordena por la cantidad predicha promedio. Ves qué debería venderse mejor. La demo tiene solo registros antiguos. Con registros planeados para agosto en los datos, esta lista ayudaría a un gerente a pedir el inventario correcto.

**Un gráfico para revisar.**

1. Agrega el promedio de la cantidad real y de la cantidad predicha.
2. Agrupa por el nombre del registro, para que cada registro sea un punto.
3. Cambia a gráfico de dispersión. Apaga la leyenda y haz los puntos más pequeños.

Las buenas predicciones quedan cerca de la diagonal, donde los dos números son iguales. Aquí los puntos se dispersan en varios lugares, sobre todo en cantidades grandes. Algunas ventas muy grandes tienen una predicción de solo unas 500.

La página del modelo tiene un gráfico parecido, pero puedes filtrar tu versión por ciudad o mes para hallar el punto débil.
