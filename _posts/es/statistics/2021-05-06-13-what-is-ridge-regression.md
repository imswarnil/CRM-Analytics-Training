---
title: "¿Qué es la regresión ridge? El juego de los topos"
nav: Regresión ridge
description: La regresión ridge empuja los coeficientes hacia abajo y apaga señales débiles. Mira qué hace lambda y qué falla si es muy chica o muy grande.
lang: es
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/es/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: Topos fuertes y débiles
- at: 554
  label: 'Sin martillo: regresión común'
- at: 568
  label: Golpea más fuerte y baja el error
- at: 592
  label: 'Demasiado fuerte: underfitting'
- at: 623
  label: Encuentra la mejor lambda
questions:
- q: "¿Qué es lambda en la regresión ridge?"
  a: La fuerza de la penalización a los coeficientes grandes. En 0 tienes regresión común. A medida que crece, los coeficientes se encogen hacia cero.
- q: "¿En qué se diferencia ridge de lasso?"
  a: Ridge achica los coeficientes, pero normalmente conserva todas las columnas. Lasso puede dejar algunos exactamente en cero, así que también selecciona columnas.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Piensa en el juego de arcade donde golpeas topos con un martillo. Cada columna del modelo es un topo. Un topo fuerte lleva una señal real. Uno débil es solo ruido.

La regresión común no usa martillo, así que todos los topos quedan de pie, y el error de prueba del ejemplo es 235. La regresión ridge los golpea a todos. Los fuertes siguen arriba y los débiles bajan.

El tamaño del martillo se llama **lambda**.

- Una lambda pequeña ya reduce mucho el error.
- Una más grande lleva los coeficientes a un tamaño normal.
- Una enorme aplasta todo. Entonces el modelo ignora tus columnas, lo que se llama underfitting (subajuste).

El mejor valor está en algún punto del medio. Prueba muchos valores, grafica el error de prueba de cada uno y toma el punto más bajo. En este ejemplo es 0.844.

No defines lambda en Einstein Discovery. Se elige por ti. Ahora también puedes escoger otro algoritmo en los ajustes del modelo, pero la regresión sigue siendo la más fácil de explicar a los usuarios.
