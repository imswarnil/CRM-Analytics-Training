---
title: Quita columnas duplicadas con las mejoras del modelo
nav: Corrige duplicados
description: Dos columnas con la misma información parten un efecto en dos. Usa las sugerencias de mejora para hallarlas y decide tú mismo qué quitar.
lang: es
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/es/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: Dos medios efectos en una predicción
- at: 1040
  label: Por qué la ejecución tardó tanto
- at: 1065
  label: El ejemplo de Chicago e Illinois
- at: 1089
  label: Abre la lista de mejoras
- at: 1132
  label: Decide qué quitar
questions:
- q: "¿Las columnas duplicadas siempre dañan la predicción?"
  a: 'Normalmente no mucho, porque los efectos partidos aún se suman. Lo que sufre es la explicación: cada columna parece más débil de lo que es, y los resultados cambian con facilidad entre ejecuciones.'
- q: "¿Debes aceptar cada sugerencia de la herramienta sobre tus columnas?"
  a: No. Ve estadística, no tu negocio. Quita las copias exactas, pero piensa antes de eliminar una columna sobre la que se puede actuar o que explica algo distinto.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Pide a la historia una predicción y mira las barras. Vertical y VCode muestran cada una más o menos el mismo efecto pequeño, -0.35 y -0.31. En realidad es un solo efecto cortado en dos.

Esto hace difícil explicar los números. Digamos que el modelo da +5 a Chicago y +5 a Illinois. Si alguien pregunta cuánto vale un cliente de Chicago, la respuesta correcta es 10, porque Chicago está en Illinois. Lee un solo número y te equivocas por la mitad.

El botón **Improvements** te enumera esos problemas:

- VCode y vertical son idénticas
- región y ejecutivo de cuenta se parecen en 99.9%
- monto y promoción están relacionados, quizá porque las promociones van a las ventas más grandes

Hoy el mismo tipo de consejo aparece como alertas en la página del modelo.

Igual decides tú. El ejemplo quita VCode, porque vertical es más fácil de leer. Conserva región, monto y promoción, y crea una historia nueva. Ahora hay dos buenas candidatas, y necesitas una forma justa de compararlas.
