---
title: Cómo leer una historia de Einstein Discovery
description: Abre una historia terminada, mira qué factores pesan más, prueba una predicción hipotética y revisa la calidad del modelo con R², MAE y RMSE.
lang: es
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: Leer una historia
icon: book-open
permalink: "/es/basics/how-to-read-an-einstein-discovery-story/"
video: aPwndqsmaGk
start: 1362.6
end: 1510.7
moments:
- at: 1362
  label: Abre una historia
- at: 1406
  label: Encuentra el factor más fuerte
- at: 1442
  label: Prueba una predicción hipotética
- at: 1457
  label: Revisa la calidad del modelo
questions:
- q: "¿Qué te dice R² sobre un modelo?"
  a: Qué parte de la variación de un número explica el modelo, de 0 a 1. Más alto es mejor, pero un valor muy cercano a 1 puede indicar que un campo revela la respuesta.
- q: "¿Qué es la fuga de datos (data leakage)?"
  a: Usar un campo que se llena solo después de conocer el resultado, como el motivo de pérdida. El modelo parece preciso en las pruebas pero falla con registros nuevos, así que deja ese campo fuera.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Una historia se construye sobre un dataset y un objetivo. En el ejemplo, el objetivo es que la cantidad vendida por día sea lo más alta posible.

Léela en este orden:

1. Empieza por el factor más fuerte. Aquí la ciudad tiene un efecto grande, y el mes también importa.
2. Lee las mejoras recomendadas.
3. Prueba una predicción hipotética. Elige una ciudad, un mes y un artículo, y mira la cantidad que espera el modelo.
4. Revisa la calidad. R² muestra qué parte de la variación explica el modelo. MAE y RMSE muestran cuánto se alejan las predicciones, en las unidades del objetivo. La validación cruzada comprueba si el resultado se mantiene en distintas partes de los datos.
5. Implementa el modelo cuando te convenza.

Esta pantalla es para quien construye el modelo, no para el equipo de ventas. Los usuarios finales solo ven la predicción terminada. Una relación fuerte entre un campo y el resultado no demuestra que uno cause el otro.
