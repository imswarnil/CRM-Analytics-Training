---
title: Por qué los outliers pueden inflar R²
nav: R² y outliers
description: R² compara tu modelo con adivinar el promedio. Unos pocos valores extremos hacen muy mala esa suposición, así que sube sin un modelo mejor.
lang: es
section: stories
number: 16
slug: why-outliers-make-r2-look-good
icon: divide
permalink: "/es/stories/why-outliers-make-r2-look-good/"
video: N1Z7GYS16Ug
start: 1442.3
end: 1714.5
moments:
- at: 1442
  label: MAE en una frase
- at: 1470
  label: La idea detrás de R²
- at: 1499
  label: Adivina el promedio o usa el modelo
- at: 1541
  label: Un modelo perfecto da 1
- at: 1568
  label: Cuando la comparación es injusta
- at: 1647
  label: Los outliers son la causa usual
questions:
- q: R² baja al quitar atípicos, pero MAE también baja. ¿Qué versión es mejor?
  a: Probablemente la nueva, porque su error típico es menor. El R² viejo era alto en parte porque los valores extremos hacían muy mala la suposición del promedio. Recuerda que las dos versiones cubren filas distintas.
- q: "¿Qué significa un R² de 0?"
  a: El modelo no es mejor que predecir siempre el promedio de los datos.
snippets:
- title: R² como fórmula
  lang: text
  code: |
    R² = 1 - (squared error of the model / squared error of the average)

    Error of the model is 0         -> R² = 1
    Same error as the average       -> R² = 0
---
Supón que no tienes modelo. Tu mejor suposición simple para cualquier venta es el promedio, 335. Te equivocarías a menudo, y ese error se puede medir. El modelo también se equivoca. R² divide el segundo entre el primero y resta el resultado de 1.

Un modelo casi sin error se acerca a 1. Uno tan malo como la suposición simple da 0.

Ahora agrega unos días con 3,000 o 5,000 piezas. La suposición del promedio es terrible en esas filas, y los errores se elevan al cuadrado, así que pesan mucho. El número por el que divides se vuelve enorme. La fracción se hace pequeña y R² sube. Tu modelo no mejoró. Solo tiene un rival más débil.

Así que trata un R² muy alto, como 0.95, como una advertencia. Mira los atípicos y revisa también el MAE.

Esto importa sobre todo al predecir un número. En un modelo de sí o no usas otras métricas.
