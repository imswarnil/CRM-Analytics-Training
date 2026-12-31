---
title: "¿Dónde se usa una predicción de Einstein Discovery?"
nav: Tres lugares donde usarla
description: 'El camino desde los datos hasta una predicción implementada y sus tres destinos: un objeto de Salesforce, un dataset de CRM Analytics u otro sistema por API.'
lang: es
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: "/es/deploy-predictions/where-can-you-use-them/"
video: yS1hQtdjGr4
start: 42.9
end: 221.0
moments:
- at: 42
  label: Combina los datos en un dataset
- at: 105
  label: Echa un vistazo antes de entrenar
- at: 143
  label: Una predicción es un contenedor con nombre
- at: 167
  label: En un registro de Salesforce
- at: 181
  label: Por API o en un dataset
- at: 208
  label: Más que una puntuación
questions:
- q: "¿Cuándo puntuarías un dataset en lugar de un objeto de Salesforce?"
  a: Cuando se necesitan muchas predicciones en un dashboard, cuando los datos no están en un objeto de Salesforce o cuando quieres probar el modelo en silencio antes de mostrarlo.
- q: "¿Qué te da una predicción además de la puntuación?"
  a: Las razones principales de la puntuación y cambios sugeridos en los campos que un usuario puede influir. Cuánto recibes de esto depende de dónde uses la predicción.
links:
- title: 'Trailhead: predice y mejora resultados'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
El trabajo antes de implementar sigue un camino fijo. Traes datos de Salesforce o de otra parte, los combinas en un dataset, los miras en una lente y entrenas un modelo. Puedes terminar con varios, por ejemplo uno por región o uno para ventas grandes y otro para pequeñas.

Para usarlos creas una **predicción**. Piénsala como una caja con nombre. Salesforce llama a la caja, y los modelos están dentro. Puedes reemplazar un modelo después sin cambiar las páginas que la muestran.

La predicción se puede usar en tres lugares:

1. **Un objeto de Salesforce.** Los usuarios ven una tarjeta en la página de registro, y la puntuación puede guardarse en un campo.
2. **Un dataset.** Un trabajo agrega la puntuación a cada fila, lista para dashboards.
3. **Otro sistema.** Envía valores por la API y recibe la predicción.

Decide esto pronto. El lugar decide qué campos están disponibles cuando se calcula la puntuación, y esos son los únicos que tu modelo debe necesitar.
