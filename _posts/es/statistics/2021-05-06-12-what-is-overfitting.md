---
title: "¿Qué es el overfitting? Cómo verlo en un modelo"
nav: Overfitting
description: 'Un modelo que acierta cada punto de entrenamiento puede fallar con datos nuevos. Mira las dos señales: gran error de prueba y coeficientes enormes.'
lang: es
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/es/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: Diez puntos para aprender
- at: 406
  label: Divide en entrenamiento y prueba
- at: 421
  label: Una línea que toca cada punto
- at: 459
  label: Error cero y luego 235
- at: 473
  label: Coeficientes demasiado grandes
questions:
- q: "¿Cómo notas que un modelo tiene overfitting?"
  a: Le va muy bien con los datos de entrenamiento y claramente peor con datos que no vio. Coeficientes muy grandes que se anulan entre sí son otra señal.
- q: "¿Cómo puedes reducir el overfitting?"
  a: Usa más filas, quita columnas débiles, usa un modelo más simple o penaliza los coeficientes grandes. Prueba cada cambio con datos que el modelo no vio.
links:
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Toma diez puntos con una tendencia clara. Usa cinco para crear un modelo y guarda cinco para probarlo.

Si le das suficiente libertad, el modelo dibuja una curva por cada punto de entrenamiento. El error de entrenamiento es cero, lo que se ve genial. En los otros cinco puntos el error cuadrático es 235. La curva aprendió de memoria los puntos exactos y perdió la tendencia. Eso es overfitting (sobreajuste).

Hay dos señales:

1. **Una gran brecha entre el error de entrenamiento y el de prueba.** Juzga siempre un modelo con datos de los que no aprendió.
2. **Coeficientes muy grandes.** Los resultados aquí van de cerca de -7.5 a +5, pero los coeficientes van de -39 a +19. El modelo suma números grandes y los resta otra vez para acertar cada punto.

La segunda señal es útil. Si los coeficientes grandes vienen con el overfitting, puedes castigar al modelo por hacerlos grandes. Esa es la idea de la regresión ridge.

Una revisión rápida en el trabajo diario: si un modelo parece casi perfecto, sospecha primero y alégrate después.
