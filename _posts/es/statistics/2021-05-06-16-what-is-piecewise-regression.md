---
title: 'Regresión por tramos: cómo el modelo sigue curvas'
nav: Regresión por tramos
description: Los datos de negocio rara vez son una línea recta. Mira cómo cortar una columna en diez grupos sigue una curva y por qué igual revisar cada historia.
lang: es
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: "/es/statistics/what-is-piecewise-regression/"
video: o2_2j4X1KQI
start: 1020.4
end: 1238.5
moments:
- at: 1020
  label: No todo es una línea
- at: 1051
  label: De cerca parece plano
- at: 1078
  label: Temperatura y consumo de energía
- at: 1118
  label: Una línea no capta la curva
- at: 1130
  label: Dos partes y luego diez grupos
- at: 1186
  label: Por qué debes revisar la historia
questions:
- q: "¿Cómo puede un modelo lineal describir una curva?"
  a: Corta la entrada en rangos y deja que cada rango tenga su propio efecto. Muchos escalones o líneas cortas juntos siguen de cerca la curva.
- q: "¿Por qué una persona debe revisar un modelo con buenas métricas?"
  a: Puede haber aprendido algo que no querías, como una columna llenada después del resultado. Las métricas no lo muestran, pero quien conoce el proceso lo notará.
---
Un modelo lineal suena demasiado simple para la vida real. El truco es trabajar por partes. Párate en un campo y el suelo se ve plano. Corta una curva en partes cortas y cada una es casi recta.

El ejemplo es el consumo de electricidad según la temperatura en una casa de Chicago. RMSE es el error típico, así que menos es mejor:

- adivinar siempre el promedio: 8.8
- una línea recta: 7.45
- dos partes, cortadas a 50 grados, cuando empieza el aire acondicionado: 5.37
- diez grupos, como lo hace Einstein Discovery: 5.40

La versión de dos partes necesitó a alguien que conoce la casa. Los diez grupos quedaron cerca sin ningún conocimiento.

Entonces, ¿por qué leer tú la historia? La herramienta sabe de matemáticas y tú del negocio. Si un insight se ve raro, hay tres opciones: agregar datos que lo expliquen, quitar la columna que lo causa o aceptar que tu idea estaba equivocada. Revisa, cambia y ejecuta otra vez antes de basar una decisión en ello.
