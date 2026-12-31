---
title: Agrega columnas con una receta para una historia nueva
nav: Columnas con receta
description: Une con una receta tres columnas extra al dataset de oportunidades, ejecútala y crea una segunda historia de Einstein Discovery con el resultado.
lang: es
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/es/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: Por qué agregar más columnas
- at: 521
  label: Empieza una receta
- at: 547
  label: Une el segundo dataset
- at: 566
  label: Quita el ID duplicado y ejecuta
- at: 595
  label: Crea la segunda historia
questions:
- q: "¿Qué unión usarías para agregar columnas sin perder filas?"
  a: Un Lookup o un Left Join desde el dataset principal, por una clave única. Lookup devuelve una sola fila coincidente, así que la cantidad de filas no cambia.
- q: "¿Por qué una columna de ID debe quedar fuera de un modelo?"
  a: Es distinta en cada fila, así que no hay ningún patrón que aprender. Solo hace lenta la ejecución y puede engañar al modelo.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
La primera historia está bien, pero hay columnas útiles en otro dataset: ejecutivo de cuenta, participación de consultoría de gestión y un código llamado VCode. Una receta puede juntarlas.

1. Crea una receta a partir del dataset de oportunidades y ponle un nombre claro.
2. Agrega el segundo dataset y relaciónalos por el ID de oportunidad.
3. Elige las tres columnas nuevas.
4. Desmarca el segundo ID de oportunidad, porque ya tienes uno.
5. Ejecuta la receta y sigue su avance en Data Manager.
6. Abre el dataset nuevo en Analytics Studio y crea una historia a partir de él.

Revisa el objetivo otra vez. La herramienta sugiere Amount cada vez, así que debes elegir **Is Won: true** de nuevo. Si lo olvidas, obtienes una historia completa sobre la pregunta equivocada.

El editor de recetas hoy se ve distinto. Agregas un nodo Join y eliges tú el tipo de unión. Compara la cantidad de filas antes y después: si creció, la clave no es única en el segundo dataset.
