---
title: Quita los campos que sesgan una predicción
description: Conserva la mayoría de los campos, pero quita los que se llenan solo tras saber el resultado. Un campo de recargo haría el modelo perfecto e inútil.
lang: es
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: Campos y sesgo retrospectivo
icon: scale
permalink: "/es/prediction-builder/how-to-remove-hindsight-bias/"
video: xnCiaQRCIX8
start: 391.4
end: 488.5
moments:
- at: 391
  label: Al principio se usan todos los campos
- at: 414
  label: Cuándo quitar un campo
- at: 424
  label: Datos personales y sesgo no deseado
- at: 441
  label: El ejemplo del recargo
questions:
- q: "¿Qué es el sesgo retrospectivo (hindsight bias) en una predicción?"
  a: El modelo usa un campo que se llena solo después de conocer el resultado. Parece muy preciso con registros antiguos, pero falla con los nuevos, donde ese campo aún está vacío.
- q: "¿Cómo detectas un campo que revela la respuesta?"
  a: 'La calidad es demasiado buena para ser verdad, o un campo pesa mucho más que el resto. Pregunta cuándo recibe su valor ese campo: antes del resultado o después.'
- q: "¿Basta con quitar un campo sensible como la edad?"
  a: No. Otro campo puede sustituirlo, por ejemplo un código postal en lugar del ingreso o el origen. Revisa también los campos relacionados y mira los resultados de cada grupo.
links:
- title: 'Trailhead: detectar y prevenir el sesgo en los modelos'
  url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
Al principio, todos los campos del objeto están seleccionados. Es un buen comienzo, porque muchas veces no sabes qué campo importa. Quita un campo solo cuando tengas una razón. Hay dos principales.

**Información injusta o privada.** Saca los datos personales y los campos que podrían tratar injustamente a un grupo de personas.

**Información del futuro.** Esta se pasa por alto fácilmente. El objeto de facturas tiene un campo de recargo. El recargo se agrega solo después de un pago atrasado. Así que en los registros antiguos, "tiene recargo" siempre significa "se atrasó". El modelo lo descubriría enseguida y se vería casi perfecto. Pero una factura nueva nunca tiene recargo todavía, así que la puntuación no valdría nada.

Para cada campo, hazte una pregunta: ¿este valor ya existe en el momento en que quiero la predicción? Si no, sácalo.

Ejemplos comunes son el motivo de cierre, la fecha de pago, una nota de cancelación o un monto final que alguien completa al terminar.
