---
title: 'Crea una historia: ¿solo insights o con predicciones?'
nav: Tu primera historia
description: Define el objetivo, elige entre solo insights e insights con predicciones y aprende por qué la opción rápida es mejor primero con datos anchos.
lang: es
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: "/es/einstein-discovery/insights-only-or-with-predictions/"
video: ihmdSFf7-6Y
start: 340.5
end: 520.0
moments:
- at: 340
  label: Empieza desde el dataset
- at: 356
  label: 'Maximiza Survived: Yes'
- at: 373
  label: Dos tipos de historia
- at: 415
  label: Por qué la primera debe ser rápida
- at: 469
  label: El costo de un campo equivocado
- at: 500
  label: Columnas automáticas o manuales
questions:
- q: Filtraste una lente y luego hiciste clic en Create Story. ¿Qué filas usa la historia?
  a: Todas las filas del dataset. Los filtros y grupos de la lente no pasan, así que define el filtro en la propia historia.
- q: "¿Cuándo crearías una historia solo con insights?"
  a: En las primeras ejecuciones de un dataset grande con muchas columnas. Es más rápida porque no se crea modelo, y pronto ves qué campos quitar.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Puedes empezar una historia directo desde la lente que explorabas. Un aviso: los filtros y grupos de esa lente no vienen. La historia lee el dataset completo.

1. Define el objetivo: maximizar **Survived** con el valor **Yes**.
2. Elige la app donde se guarda la historia.
3. Elige el tipo. **Insights only** encuentra las relaciones en los datos. **Insights and predictions** además crea un modelo y tarda más.
4. Deja que la herramienta elija las columnas o elígelas tú.
5. Crea la historia.

Imagina que esperas media hora, abres el resultado y ves enseguida que un campo no debería estar. Quitarlo toma segundos, pero vuelves a esperar. Haz las primeras rondas solo con insights, limpia las columnas y crea el modelo cuando la lista esté bien.

Las pantallas cambiaron desde 2021. Salesforce ahora lo llama crear un modelo, y algunas opciones se ven distintas, pero las decisiones sobre objetivo y columnas son las mismas.
