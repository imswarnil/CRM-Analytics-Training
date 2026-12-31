---
title: Validación cruzada k-fold en Einstein Discovery
nav: Validación cruzada
description: Una sola división de prueba puede elegir mal por suerte. Mira cómo la validación cruzada usa cada fila para entrenar y probar y da un error honesto.
lang: es
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/es/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: Intercambia entrenamiento y prueba
- at: 676
  label: La debilidad de una sola división
- at: 702
  label: Dos mitades, dos mejores valores
- at: 728
  label: Usa el promedio y luego todas las filas
- at: 756
  label: Una estimación honesta del error
- at: 782
  label: Cuatro folds en Einstein Discovery
questions:
- q: "¿Qué hace la validación cruzada k-fold?"
  a: Corta los datos en k partes. Cada parte es una vez la prueba mientras el modelo aprende de las otras, y los resultados se promedian.
- q: "¿Cuántos folds usa Einstein Discovery?"
  a: Cuatro. Cada fold tiene cerca del 25% de las filas, y la página de métricas muestra el resultado de cada uno.
- q: Un fold es mucho peor que los otros. ¿Qué podría significar?
  a: El modelo no es estable. Los datos pueden ser pocos, o un grupo de filas puede ser muy distinto del resto.
links:
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
La mejor lambda en la primera prueba fue 0.844. Ahora intercambia las mitades: entrena con los puntos de prueba anteriores y prueba con los de entrenamiento. Gana otra lambda. Así que con una sola división, tu mejor modelo depende de la suerte.

La validación cruzada lo resuelve:

1. Corta los datos en partes iguales.
2. Guarda una parte para probar y entrena con las otras.
3. Repite hasta que cada parte haya sido la prueba una vez.
4. Toma el ajuste con el mejor promedio.
5. Crea el modelo final con todas las filas.

No se desperdicia ninguna fila, porque al final todas sirven para entrenar.

Además obtienes un error más honesto. Medido en las filas de las que aprendió, el modelo final tiene un error cuadrático medio de 1.58. Medido en filas apartadas es 2.68. El segundo número es el que debes decir a tus usuarios.

El ejemplo usa dos partes. Einstein Discovery usa cuatro. Esto baja mucho el riesgo de overfitting, pero no ayuda si una columna ya contiene la respuesta.
