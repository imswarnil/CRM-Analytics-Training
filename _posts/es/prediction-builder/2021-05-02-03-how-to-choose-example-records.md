---
title: Elige los datos de los que aprende Einstein
description: Indica qué campo tiene la respuesta y de qué registros pasados aprender. Necesitas al menos 400 registros, con 100 de cada respuesta.
lang: es
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: Registros de ejemplo
icon: history
permalink: "/es/prediction-builder/how-to-choose-example-records/"
video: xnCiaQRCIX8
start: 223.1
end: 390.0
moments:
- at: 223
  label: El campo que tiene la respuesta
- at: 259
  label: Aprende de registros pasados
- at: 290
  label: Facturas antiguas y facturas abiertas
- at: 331
  label: Revisa los datos
- at: 348
  label: El mínimo de registros
questions:
- q: "¿Cuántos registros necesita una predicción de sí o no?"
  a: Al menos 400 registros pasados, con al menos 100 sí y 100 no. Más registros suelen dar un mejor resultado.
- q: "¿Cuál es la diferencia entre el conjunto de ejemplo y el de predicción?"
  a: El de ejemplo tiene los registros cuyo resultado se conoce, y el modelo aprende de ellos. El de predicción tiene los registros abiertos que recibirán una puntuación.
- q: "¿Por qué las facturas abiertas deben quedar fuera del conjunto de ejemplo?"
  a: Su resultado aún no se conoce. Una factura sin pagar contaría como no atrasada, y el modelo aprendería algo falso.
---
Einstein aprende de casos cuyo final ya conoces. Dile dos cosas.

**¿Cuál es la respuesta?** El ejemplo usa un campo de fórmula que es verdadero cuando una factura se pagó tarde. Si puedes poner la respuesta en un informe, puedes predecirla. El creador también permite describir sí y no con filtros, así que no siempre necesitas un campo nuevo.

**¿Qué registros están terminados?** Una factura con estado Pending todavía no tiene respuesta. Todas las demás sí. El filtro "el estado no es Pending" da los registros para aprender. Las pendientes son las que recibirán puntuación.

Luego mira el verificador de datos a la derecha. Necesitas al menos:

- 400 registros pasados en total
- 100 con respuesta sí
- 100 con respuesta no

También muestra cuántos registros abiertos se puntuarán.

5,000 facturas con solo 40 atrasadas no bastan. Usa un segmento más amplio o un período más largo.
