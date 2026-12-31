---
title: Predicciones hipotéticas, métricas y alertas del modelo
nav: Qué pasaría si
description: Prueba un pasajero con una predicción hipotética, mira la página de métricas y decide qué hacer cuando dos campos resultan casi iguales.
lang: es
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/es/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: Prueba un pasajero
- at: 1041
  label: Predicción y mejora
- at: 1066
  label: La página de métricas
- at: 1117
  label: Coeficientes y umbral
- at: 1173
  label: Clase y tarifa parecen lo mismo
- at: 1224
  label: Prueba las dos versiones
questions:
- q: "¿Qué es un análisis what-if en Einstein Discovery?"
  a: Ingresas valores de un registro imaginado y ves el resultado predicho, las razones y las mejoras posibles. Es una forma rápida de comprobar si el modelo tiene sentido.
- q: Dos campos de entrada están muy relacionados. ¿Cómo decides cuál conservar?
  a: Pregunta al negocio si de verdad siempre van juntos. Luego crea un modelo con cada versión y compara la calidad. Si quedan cerca, conserva el que sea más fácil de explicar.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Antes de confiar en el modelo, pruébalo de tres formas.

**1. Prueba un caso.** En la página de predicciones, ingresa un pasajero: 28 años, segunda clase, sin familiares a bordo. El modelo espera que esta persona muera y muestra qué cambiaría eso, como una tarifa distinta.

**2. Mira la calidad.** Como el resultado es sí o no, ves AUC, una matriz de confusión y un umbral que puedes mover. Una muestra de filas muestra lado a lado lo predicho y lo real. Decide con las métricas de todos los datos.

**3. Lee las actualizaciones recomendadas.** Aquí la herramienta dice que clase y tarifa son casi lo mismo. ¿Siempre es así? Quizá algunos boletos de primera se vendieron con descuento. Los datos solos no lo dicen, pero quienes vendieron los boletos podrían.

Si nadie lo sabe, crea una versión sin uno de los campos y compara. No quites un campo solo porque un mensaje lo sugiere.
