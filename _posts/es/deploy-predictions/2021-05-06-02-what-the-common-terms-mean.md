---
title: 'Términos de Einstein Discovery: granularidad, binning, fuga y más'
nav: Términos clave
description: 'Las palabras que verás antes de implementar un modelo: data prep, granularidad, binning, atípicos, fuga de datos, colinealidad y coeficientes, en palabras simples.'
lang: es
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/es/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: Campos que preparas en los datos
- at: 286
  label: Una historia y sus variables
- at: 309
  label: Binning y el nivel de filas
- at: 348
  label: Atípicos en el tamaño de las ventas
- at: 397
  label: Un campo que revela la respuesta
- at: 440
  label: Qué son los coeficientes
questions:
- q: "¿Qué errores debes descartar antes de implementar un modelo?"
  a: Nivel de filas equivocado, campos que se llenan después del resultado, valores extremos y métricas que nadie revisó. Todos cuestan menos de arreglar antes de que alguien vea una puntuación.
- q: "¿Qué es la fuga de datos (data leakage)?"
  a: Un campo contiene la respuesta, o se llena solo porque ocurrió el resultado, como el motivo de abandono. El modelo se ve muy bien al entrenar y falla en los registros abiertos.
---
Aprende estas palabras antes de implementar. También te ayudan a comprobar que el modelo está listo.

**Data prep.** Construyes el dataset con dataflows o recetas: fórmulas, marcas y fuentes combinadas. Lleva tiempo, así que planifícalo.

**Variables.** El resultado (outcome) es lo que maximizas o minimizas. Las variables de entrada son fechas, números y categorías de texto.

**Binning.** Los números se agrupan en rangos. Puedes cambiar los rangos.

**Granularidad (grain).** Lo que representa una fila. Para predecir el churn, una fila es un cliente. Para las ventas, una fila es una oportunidad.

**Atípicos (outliers).** Valores poco comunes, como una venta de 3 millones cuando la mayoría está muy por debajo de 1 millón.

**Fuga de datos.** Un campo que revela la respuesta, como el motivo de abandono. Quítalo.

**Coeficientes.** El efecto positivo o negativo de cada valor sobre el resultado.

**Validación K-fold.** Los datos se dividen en cuatro partes para probar el modelo. Mira las métricas antes de aceptarlo.
