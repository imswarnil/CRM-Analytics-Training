---
title: Tasa de captura acumulada, lift y Gini explicados
nav: Gini y lift
description: 'Lee el gráfico de captura acumulada: cuántas ventas ganadas hay en tus mejores puntuaciones, cómo calcular el lift y qué compara el coeficiente de Gini.'
lang: es
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/es/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: Abre las métricas del modelo
- at: 26
  label: Lee el gráfico de tasa de captura
- at: 40
  label: De la tasa de captura al lift
- at: 66
  label: 80% de las ganadas con 60% de las ventas
- at: 92
  label: El coeficiente de Gini
questions:
- q: El 10% de prospectos mejor puntuados tiene el 25% de todas las ganadas. ¿Cuál es el lift?
  a: 2.5, que es 25% dividido entre 10%. Un prospecto de ese grupo tiene 2.5 veces más probabilidad de ganar que uno elegido al azar.
- q: "¿Qué significa un coeficiente de Gini de 0?"
  a: El modelo no ordena los registros mejor que el azar. Un valor de 1 es un orden perfecto, que en datos reales suele significar que una columna revela la respuesta.
snippets:
- title: Lift y tasa de captura
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo en realidad?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Cuando varias historias tienen sentido, deja que los números elijan. Abre el menú arriba a la derecha de la historia y selecciona las métricas del modelo.

El primer gráfico es la tasa de captura acumulada. Imagina todas las ventas ordenadas por puntuación, la mejor primero. El gráfico muestra qué parte de las ganadas reales encontraste después de cada paso.

- El 10% mejor de las ventas tiene el 25% de las ganadas. Divide 25 entre 10 y obtienes un **lift** de 2.5.
- El 60% mejor tiene casi el 80% de las ganadas.

Esa segunda línea es fácil de explicar a un gerente de ventas: deja fuera el 40% más débil de las ventas y pierdes más o menos una quinta parte de las ganadas.

El **coeficiente de Gini** convierte el gráfico en un solo número. Mide dónde está el modelo entre el orden al azar y el orden perfecto. Un modelo útil cae entre 0 y 1, y más alto es mejor.

Gini solo juzga el orden de los registros. No dice qué puntuación debe contar como un sí. Para eso necesitas un umbral.
