---
title: Lista de revisión antes de implementar un modelo de Einstein Discovery
nav: Antes de implementar
description: 'Lo que pide el asistente de implementación: nombre, objetivo, mapeo de campos, segmentos y estado final de un registro. Luego vigílalo en Model Manager.'
lang: es
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/es/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: Lo que pide la implementación
- at: 482
  label: Modelos y mapeo de campos
- at: 501
  label: El estado final de un registro
- at: 532
  label: Vigílalo en Model Manager
questions:
- q: "¿Qué información necesitas tener lista para la implementación?"
  a: El objeto, un campo para cada variable del modelo, los segmentos, los campos que los usuarios pueden cambiar y la regla que dice cuándo un registro está terminado.
- q: "¿Qué puedes hacer en Model Manager después de implementar?"
  a: Ver el uso y las estadísticas, editar los modelos de una predicción, crear la plantilla de precisión y puntuar registros en bloque.
---
Implementar es el último paso y el más corto. Reúne tus respuestas antes de abrir el asistente, y revisa primero los datos y las métricas del modelo.

- ¿Cómo se llama la predicción?
- ¿Va a un objeto de Salesforce, o se usa fuera de uno, en un dataflow o por API?
- ¿Qué modelos usa?
- ¿Qué campo del objeto corresponde a cada columna del modelo?
- ¿Hay un modelo o uno por segmento, por ejemplo uno por región?
- ¿Quieres guardar la puntuación en un campo?
- ¿Cuándo está terminado un registro? Una oportunidad cerrada ya no necesita predicciones.

La última respuesta se olvida fácil. Detiene puntuaciones inútiles y permite comparar después la predicción con el resultado real.

Después vigilas la predicción en Model Manager. Ahí ves el uso, editas los modelos, revisas la precisión y puntúas registros en bloque.
