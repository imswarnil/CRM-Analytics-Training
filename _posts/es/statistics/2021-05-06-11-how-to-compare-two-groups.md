---
title: '"What is the difference": compara dos grupos'
nav: Compara dos grupos
description: Compara noviembre con diciembre, o un grupo de prueba con uno de control, y mira qué parte de la brecha queda al quitar otros factores.
lang: es
section: statistics
number: 11
slug: how-to-compare-two-groups
icon: scale
permalink: "/es/statistics/how-to-compare-two-groups/"
video: o2_2j4X1KQI
start: 279.9
end: 389.7
moments:
- at: 279
  label: Diciembre es más bajo que noviembre
- at: 292
  label: Pide la diferencia
- at: 308
  label: Cupones y displays explican parte
- at: 337
  label: Úsalo para una prueba A/B
- at: 351
  label: La regresión detrás del gráfico
questions:
- q: "¿Por qué no comparar los promedios simples de un grupo de prueba y uno de control?"
  a: Si los grupos difieren en otras cosas, como región o producto, la brecha simple las mezcla con el efecto de la prueba. La regresión las separa, pero solo en columnas que tengas.
- q: ¿Cuál es la diferencia entre "why it happened" y "what is the difference"?
  a: La primera compara un grupo con el promedio general. La segunda compara entre sí dos grupos que tú eliges.
---
Noviembre es el mejor mes y diciembre es más bajo. Para ver por qué, pide la diferencia entre los dos meses.

Obtienes otro waterfall. Esta vez empieza con un mes y termina con el otro. Destacan dos barras: los cupones y las promociones en exhibidor funcionan peor en diciembre. También hay una barra de -67 unidades para el mes mismo. Así que, incluso con las mismas promociones, diciembre vendería menos.

Esta vista también sirve para una prueba A/B. Toma un grupo que vio la oferta nueva y otro que no, y compáralos. La barra del grupo mismo es el efecto de la oferta, después de considerar las otras columnas. Si un grupo tenía más clientes de una ciudad fuerte, esa parte va en su propia barra.

Solo puede corregir por columnas que están en los datos. Una buena división al azar sigue siendo el mejor inicio.

Detrás de estos gráficos hay un modelo de regresión. No el simple de la escuela, sino una versión que maneja muchas columnas y pares de columnas.
