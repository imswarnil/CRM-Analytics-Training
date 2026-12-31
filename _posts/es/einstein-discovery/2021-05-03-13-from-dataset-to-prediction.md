---
title: 'Del dataset a la predicción: las piezas y su orden'
nav: Del dataset a predecir
description: 'Datasets, recetas, historias, modelos y predicciones: mira qué hace cada pieza, cómo se conectan y dónde puedes usar la predicción terminada.'
lang: es
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: "/es/einstein-discovery/from-dataset-to-prediction/"
video: 8j8znCSR_SU
start: 1576.6
end: 1789.7
moments:
- at: 1576
  label: Las piezas que ya conoces
- at: 1621
  label: Explora primero los datos
- at: 1639
  label: Una historia tiene un modelo detrás
- at: 1658
  label: Varias historias sobre un dataset
- at: 1679
  label: Implementa bajo una predicción
- at: 1743
  label: Puntúa un dataset entero
questions:
- q: "¿Puede una predicción usar más de un modelo?"
  a: Sí. Implementas varios modelos bajo la misma predicción y das a cada uno un filtro, por ejemplo un modelo por región. Cada registro lo puntúa el modelo que le corresponde.
- q: "¿Qué envía y recibe un sistema externo cuando llama a la API de predicción?"
  a: Envía el ID de la predicción y los valores de entrada del registro. Recibe la puntuación y, si las pide, las razones principales y las mejoras sugeridas.
links:
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery usa las mismas piezas que el resto de CRM Analytics y agrega algunas propias.

1. **Dataset.** Todo empieza aquí. Una historia no puede leer objetos de Salesforce directamente.
2. **Receta.** Une datos y agrega campos como duraciones y marcas.
3. **Lente.** Mira los datos antes de seguir. ¿Cómo se reparten los valores?
4. **Historia** (story). Los gráficos y explicaciones que lees. Detrás hay un modelo con cifras de calidad.
5. **Predicción.** La forma implementada que otras herramientas pueden llamar.

Un dataset puede tener muchas historias. Filtra una para etapas tempranas y otra para etapas tardías, o haz una por región. Puedes juntarlas bajo una predicción, para que los usuarios vean una sola puntuación.

La predicción terminada puede aparecer en una página Lightning, responder llamadas de API, agregar una columna predicha a un dataset en una receta o funcionar dentro de Tableau.

No confundas la historia con la predicción. Si mejoras la historia, los usuarios no ven ningún cambio hasta que implementes el modelo nuevo.
