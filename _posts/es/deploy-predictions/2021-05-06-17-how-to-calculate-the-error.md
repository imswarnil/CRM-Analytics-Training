---
title: Calcula el error de predicción con Compare Tables
nav: Grafica el error
description: Resta la predicción al valor real en Compare Tables y grafica el error. Una forma de cono es normal, pero una nube ancha pide mirar más de cerca.
lang: es
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/es/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Abre Compare Tables
- at: 854
  label: 'Agrega una fórmula: A menos B'
- at: 884
  label: Oculta la columna de predicción
- at: 896
  label: Lee la línea del cero
- at: 922
  label: Por qué un cono está bien
- at: 952
  label: Las cantidades grandes necesitan trabajo
questions:
- q: "¿Qué es un residuo?"
  a: El valor real menos el predicho. Un residuo positivo significa que el modelo se quedó corto, y uno negativo que se pasó.
- q: Casi todos los residuos de una ciudad son positivos. ¿Qué te dice eso?
  a: El modelo se queda corto en esa ciudad cada vez, así que algo de ella se le escapa. Busca una columna que falte o considera un modelo aparte.
snippets:
- title: Error por registro en SAQL
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
El primer gráfico de dispersión compara dos números. Es más fácil juzgar un número, el error.

1. En la lente, abre **Compare Tables**.
2. Haz clic en el signo más y agrega una columna de fórmula.
3. Escribe A menos B, donde A es el promedio real y B el predicho. Llámala Error.
4. Oculta la columna predicha, porque el gráfico no la necesita.
5. Vuelve al gráfico de dispersión.

Ahora la línea plana en cero es una predicción perfecta. Los puntos arriba vendieron más de lo predicho y los de abajo menos.

Espera un cono: estrecho a la izquierda, más ancho a la derecha. Un error de 20 en una venta de 200 es 10%. El mismo 10% en una venta de 400 es 40. Así que las ventas grandes pueden tener errores mayores en piezas.

Es un problema cuando la nube se abre mucho más rápido que eso. En el ejemplo pasa con las cantidades grandes, así que el modelo necesita otra ronda antes de que los usuarios confíen en él.
