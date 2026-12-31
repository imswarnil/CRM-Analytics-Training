---
title: 'R² y MAE: ¿es suficientemente bueno este modelo?'
nav: Juzga R² y MAE
description: Un error promedio de 129 puede servir a una tienda y no a otra. Lee R², MAE y las muestras de filas, y define un máximo para la siguiente versión.
lang: es
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/es/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: R² como primera revisión
- at: 1126
  label: 'MAE: 129 piezas arriba o abajo'
- at: 1199
  label: Bueno en tiendas grandes, malo en chicas
- at: 1236
  label: Cuatro ejecuciones parecidas
- at: 1291
  label: Filas predichas contra reales
- at: 1317
  label: Define un máximo de 1,100
questions:
- q: Un modelo tiene un MAE de 129. ¿Es bueno?
  a: No se puede saber sin el tamaño usual del resultado. Es cerca de 10% en una tienda que vende 1,300 piezas y más de 100% en una que vende 100.
- q: "¿Por qué mirar filas sueltas si ya tienes las métricas?"
  a: Las métricas son promedios de todas las filas. Las filas sueltas muestran dónde falla el modelo, por ejemplo siempre en una ciudad o en valores muy grandes.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: "¿Cómo evalúo la calidad de mi modelo?"
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
La primera versión tiene un R² de cerca de 0.76. Se ve bien, pero un número no basta.

**MAE** es el error absoluto medio: cuánto se aleja en promedio una predicción del valor real. Aquí son 129 piezas. Compáralo con el tamaño de tus números. La mayoría de las tiendas vende entre 0 y 600 al día, así que es un error de 20% o más. En una tienda que vende 1,300, puede ser aceptable. En una que vende 100, la predicción no sirve.

**La validación cruzada** repite el entrenamiento cuatro veces con distintas partes de los datos. Los resultados son cercanos, así que el modelo no depende de una división afortunada.

**Prediction examination** muestra una muestra de filas. Una tiene un valor real de 206 y una predicción de 353. Revisa algunas y busca un patrón.

Este modelo necesita trabajo. La primera idea es definir un máximo de 1,100 en la cantidad diaria y ejecutarlo otra vez. Verás el resultado un poco más adelante.
