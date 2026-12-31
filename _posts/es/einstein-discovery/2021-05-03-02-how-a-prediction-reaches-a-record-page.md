---
title: Cómo una predicción llega a una página de registro
nav: Del dato a la página
description: Sigue el camino del dataset al modelo y a la puntuación en la página de la cuenta, con las razones de la puntuación y lo que el usuario puede mejorar.
lang: es
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: "/es/einstein-discovery/how-a-prediction-reaches-a-record-page/"
video: R1xLX3gdl0Q
start: 332.2
end: 592.0
moments:
- at: 332
  label: Parte de CRM Analytics
- at: 359
  label: Implementa o puntúa un dataset
- at: 389
  label: Mezcla datos de Salesforce y externos
- at: 426
  label: Lo que ve el usuario
- at: 482
  label: La puntuación y sus causas
- at: 545
  label: Pon el modelo a trabajar
questions:
- q: "¿Por qué mostrar las razones junto a la puntuación de una predicción?"
  a: Un número solo cuesta creerlo y no indica qué hacer. Las razones principales y las mejoras sugeridas le dicen al usuario qué cambiar en este registro.
- q: "¿Dónde se puede usar un modelo implementado de Einstein Discovery?"
  a: En páginas de registro Lightning, en recetas que puntúan un dataset entero, en automatizaciones como flujos, en Tableau y en otros sistemas por la API.
links:
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery es una capa de CRM Analytics, no un sistema aparte. El camino es así:

1. Trae datos a un dataset, desde Salesforce, desde fuera o ambos.
2. Prepáralo: une fuentes y agrega los campos que necesitas.
3. Crea una historia, que tiene un modelo detrás.
4. Implementa el modelo como predicción.
5. Muestra el resultado donde la gente trabaja, o escribe las puntuaciones en un dataset.

Ahora míralo desde el usuario. Un vendedor abre una cuenta. Junto a los campos y dashboards hay una puntuación, por ejemplo 77, con sus causas principales y algunas formas de mejorarla.

Así se comparte el conocimiento experto. Un vendedor nuevo ve pistas que antes solo podía dar un colega con experiencia, y puede actuar sin enviar un correo y esperar.

La parte que más falla es el último paso. Un buen modelo que nunca llega a una página, una lista o un proceso no cambia nada, así que planea dónde aparecerá la puntuación antes de empezar a crear.
