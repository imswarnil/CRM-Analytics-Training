---
title: Haz preguntas con palabras sencillas
nav: Pregunta con palabras
description: Escribe una pregunta como "amount by industry" y obtén un gráfico. Aprende qué ajuste activar y cómo redactar una pregunta para que funcione.
lang: es
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/es/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: Por qué importan las preguntas escritas
- at: 919
  label: El ajuste que hay detrás
- at: 945
  label: Pon primero la medida
- at: 970
  label: Los colores se conservan
questions:
- q: En una lente falta el cuadro para preguntas escritas. ¿Qué revisas?
  a: Comprueba que Enable Conversational Exploration esté activado en los ajustes de Analytics, en Setup.
- q: "¿Cómo preparas un dataset para que las preguntas escritas funcionen bien?"
  a: Pon a los campos los nombres que la gente usa al hablar, como Account Name o Industry, y oculta los que nadie necesita. Así las sugerencias se entienden mejor.
links:
- title: 'Trailhead: crear un dashboard con una consulta conversacional'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
Puedes escribir una pregunta y dejar que la lente cree el gráfico. Salesforce lo llama exploración conversacional. Ayuda a quienes no saben qué botón agrupa los datos.

Un administrador lo activa una vez, en Setup, en los ajustes de Analytics.

Luego abre un dataset y escribe. Empieza por la medida y después di cómo dividirla:

- `amount by industry`
- la misma pregunta con el tipo de cuenta como segundo grupo

Mientras escribes aparecen sugerencias. Elige la que nombra el campo correcto, porque "industry" podría existir en más de un objeto. El gráfico cambia al instante, y desde ahí puedes seguir con las herramientas normales de la lente.

Las etiquetas y los colores que definiste en el panel Fields también se usan aquí. Es una buena razón para hacer primero ese trabajo: la gente escribe "rep name", no `OwnerId.Name`.

Si la respuesta se ve rara, lee qué dice el gráfico que mide. La causa habitual es un campo parecido elegido en las sugerencias, no un cálculo mal hecho.
