---
title: Regresión logística para predicciones de sí o no
nav: Predice sí o no
description: Usa regresión logística cuando el resultado es ganada o perdida, no un número. Mira por qué encaja, cómo definir el objetivo y agrupar columnas numéricas.
lang: es
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/es/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: Cuando el resultado no es un número
- at: 37
  label: Por qué falla una línea recta
- at: 77
  label: El ejemplo de ventas
- at: 114
  label: Define el objetivo como Is Won = true
- at: 141
  label: Agrupa los números en rangos
questions:
- q: "¿Por qué no usar regresión lineal para predecir ganada o perdida?"
  a: Una recta no tiene límites, así que puede predecir 110% o menos de 0%. La regresión logística da una curva en S que siempre se queda entre 0 y 1, así que el resultado se lee como probabilidad.
- q: "¿Cuál es la diferencia entre grupos de igual cantidad e igual ancho?"
  a: Igual cantidad pone más o menos las mismas filas en cada grupo, así cada promedio se basa en una evidencia parecida. Igual ancho da a cada grupo el mismo rango numérico, pero las filas pueden variar mucho.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Muchas preguntas de negocio tienen solo dos respuestas. ¿Ganaremos esta venta? ¿Se irá este cliente? Para ellas, Einstein Discovery usa de forma predeterminada la regresión logística cuando eliges como resultado una columna de sí o no.

Una línea recta no sirve aquí. Piensa en las horas de estudio y aprobar un examen: después de suficientes horas la recta prometería más del 100%. Una curva logística se aplana cerca de 0 y cerca de 1.

El ejemplo predice oportunidades ganadas:

1. Crea una historia desde el dataset de oportunidades.
2. Cambia el objetivo. La herramienta sugiere primero Amount, porque toma la primera columna que puede ser un resultado.
3. Elige maximizar **Is Won: true**. Minimizar "false" es la misma matemática, pero los insights son más difíciles de leer.

Las columnas numéricas se cortan en diez grupos con más o menos la misma cantidad de filas. Deja eso como punto de partida. En una columna como la edad, los grupos de igual ancho pueden leerse mejor, pero entonces algunas barras tienen muy pocas filas.
