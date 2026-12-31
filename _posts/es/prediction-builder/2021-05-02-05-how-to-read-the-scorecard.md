---
title: Crea una predicción y lee su scorecard
description: 'Nombra el campo que guarda la puntuación, crea la predicción y revisa el scorecard: su calidad y los campos que más influyen en el resultado.'
lang: es
section: prediction-builder
number: 5
slug: how-to-read-the-scorecard
nav: Crea y lee el scorecard
icon: list-checks
permalink: "/es/prediction-builder/how-to-read-the-scorecard/"
video: xnCiaQRCIX8
start: 489.2
end: 650.8
moments:
- at: 489
  label: El campo que guarda la puntuación
- at: 511
  label: Qué significa el número
- at: 529
  label: Revisa y crea
- at: 575
  label: Abre el scorecard
- at: 612
  label: Qué campos importan más
questions:
- q: "¿Qué significa una puntuación de 80 en una predicción de sí o no?"
  a: El modelo ve un 80 por ciento de probabilidad de que la respuesta sea sí. Es una probabilidad, no una promesa, así que algunos registros con puntuación alta aun así serán no.
- q: La calidad de la predicción está cerca de 100. ¿Es bueno?
  a: Desconfía. A menudo significa que un campo revela la respuesta. Mira los predictores más fuertes y quita los que reciben su valor después del resultado.
---
El último paso de la configuración pide una etiqueta de campo. Einstein crea un campo personalizado nuevo en el objeto y escribe ahí la puntuación. En una pregunta de sí o no, la puntuación es un número de 0 a 100: la probabilidad de que la respuesta sea sí.

Revisa la página de resumen y crea. El aprendizaje tarda desde unos minutos hasta unas horas, según cuántos datos tengas. Todavía no se puntúa nada.

El scorecard responde dos preguntas:

1. **¿Qué tan buena es?** Un medidor muestra la calidad esperada. Muy baja significa que los datos no explican bien el resultado. Extremadamente alta a menudo significa que un campo revela la respuesta.
2. **¿Qué aprendió?** La pestaña de predictores lista los campos con más influencia. En el ejemplo, los clientes que ya pagaron tarde probablemente lo repitan, y pagar con tarjeta de crédito se relaciona más con el atraso que la transferencia bancaria.

Muestra los predictores a alguien que conozca el negocio antes de activarlo.
