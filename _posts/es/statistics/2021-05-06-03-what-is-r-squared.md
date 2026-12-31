---
title: "¿Qué es R cuadrado? Una explicación simple"
nav: R² explicado
description: R² te dice cuánto baja el error de predicción cuando usas una columna. Míralo con cinco puntos, errores al cuadrado y una fórmula sencilla.
lang: es
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: "/es/statistics/what-is-r-squared/"
video: HqbInfF2-18
start: 371.5
end: 537.4
moments:
- at: 371
  label: La ciudad explica 35.3%
- at: 395
  label: Cinco puntos en un gráfico
- at: 408
  label: Adivina con el promedio
- at: 439
  label: Por qué se elevan al cuadrado los errores
- at: 491
  label: Adivina otra vez con x
- at: 519
  label: 40% menos de error es el R²
questions:
- q: "¿Cómo explicarías R² a un usuario de negocio?"
  a: Si adivinas siempre el promedio, cometes cierta cantidad de error. R² es la parte de ese error, medido en cuadrados, que desaparece al usar el modelo.
- q: "¿Por qué se elevan los errores al cuadrado antes de sumarlos?"
  a: Los errores por encima y por debajo del promedio se anulan, así que su suma simple es cero. Los cuadrados siempre son positivos y pesan más los fallos grandes.
snippets:
- title: El cálculo del ejemplo
  lang: text
  code: |
    R2 = 1 - (squared error with the model / squared error with the average)
    R2 = 1 - (7.93 / 13.24)
    R2 = 0.40
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
El primer gráfico le da a la ciudad un valor de 35.3%. Ese número es su R².

Esta es la idea con cinco puntos. Primero, ignora x y adivina el promedio de y en cada punto. Algunas suposiciones quedan muy altas y otras muy bajas. Si sumas los errores se anulan, así que primero los elevas al cuadrado. El total es 13.24.

Ahora traza una línea que use x. Los cuadrados se achican y su total es 7.93. Es cerca del 60% del primer total, así que el 40% del error desapareció. R² es 0.40.

Entonces R² compara dos suposiciones: una que no sabe nada y otra que usa la columna. En 0 la columna no ayuda. En 1 no queda error.

Einstein Discovery lo calcula para cada columna y muestra primero la más fuerte. Por eso la historia empieza con la ciudad.

Algo para recordar: R² mide cuánto ayuda la columna a la predicción. No dice que la columna sea la causa.
