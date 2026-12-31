---
title: Lista de revisión antes de implementar un modelo
nav: Antes de implementar
description: Revisa primero el nivel de filas, los atípicos, los campos que filtran la respuesta y las métricas. Luego reúne lo que pide el asistente de implementación.
lang: es
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: "/es/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 221
end: 555
moments:
- at: 235
  label: Campos que preparas en los datos
- at: 309
  label: Qué representa una fila
- at: 348
  label: Atípicos en el tamaño de las ventas
- at: 397
  label: Un campo que revela la respuesta
- at: 462
  label: Lo que pide la implementación
- at: 501
  label: El estado final de un registro
questions:
- q: "¿Qué errores debes descartar antes de implementar un modelo?"
  a: Nivel de filas equivocado, campos que se llenan después del resultado, valores extremos y métricas que nadie revisó. Todos cuestan menos de arreglar antes de que alguien vea una puntuación.
- q: "¿Qué información necesitas tener lista para la implementación?"
  a: El objeto, un campo para cada variable del modelo, los segmentos, los campos que los usuarios pueden cambiar y la regla que dice cuándo un registro está terminado.
---
Implementar toma unos minutos. Las revisiones previas deciden si la predicción sirve.

**Los datos**

- Una fila debe ser una cosa sobre la que predices. En churn es un cliente, en ventas una oportunidad.
- Mira los valores extremos. Si la mayoría de las ventas está entre 100,000 y 1 millón, una de 3 millones es poco común.
- Quita los campos que contienen la respuesta, como el motivo de abandono.
- Compara las métricas de tus versiones y elige una.

**La implementación**

- ¿Qué objeto recibe la predicción, o ninguno?
- ¿Qué campo de ese objeto corresponde a cada columna del modelo?
- ¿Hay un modelo o uno por segmento?
- ¿Quieres guardar la puntuación en un campo?
- ¿Cuándo está terminado un registro? Una oportunidad cerrada ya no necesita predicciones.

La última respuesta se olvida fácil. Detiene puntuaciones inútiles y permite comparar después la predicción con el resultado real.

Después vigilas la predicción en Model Manager.
