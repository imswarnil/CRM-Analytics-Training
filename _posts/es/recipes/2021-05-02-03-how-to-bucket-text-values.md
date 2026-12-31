---
title: Agrupa (bucket) valores de texto en una receta
nav: Agrupa valores de texto
description: Convierte true y false, o cualquier lista de valores, en etiquetas que se entienden. Incluye nulos, valores restantes y la opción de reemplazar la columna.
lang: es
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: "/es/recipes/how-to-bucket-text-values/"
video: RwAjt3m4uBU
start: 341.7
end: 622.7
moments:
- at: 341
  label: Agrega un nodo o abre una rama
- at: 391
  label: Transformaciones para una columna de texto
- at: 466
  label: Convierte true y false en Yes y No
- at: 506
  label: Valores que la vista previa no muestra
- at: 544
  label: Nulos y valores restantes
- at: 569
  label: Conserva o reemplaza la columna original
questions:
- q: Al crear un bucket falta un valor en la lista. ¿Falta en los datos?
  a: No siempre. La lista viene de una muestra de vista previa, así que un valor raro puede no aparecer. Escríbelo tú y la receta lo usará en todos los datos.
- q: "¿Qué pasa con los valores que no pusiste en ningún grupo?"
  a: Si no activas la opción de valores restantes, esas filas conservan su valor original en el campo nuevo. Actívala para darles una etiqueta como Other.
---
Los valores crudos a menudo no son lo que un usuario quiere leer. Un bucket asigna una etiqueta a cada valor.

Haz clic en el signo más después de la unión y agrega un nodo **Transform**. Un nodo sobre la línea cambia todo lo que viene después. Una rama es un camino aparte, así que el otro se queda como estaba.

1. Selecciona la columna de texto en la vista previa. La barra muestra lo que puedes hacer con texto.
2. Haz clic en **Bucket**. Asigna "true" a "Yes" y "false" a "No".
3. Da una etiqueta a los nulos, como "N/A".
4. Da una etiqueta a los valores restantes, como "Other".
5. Elige si conservar la columna original y ponle nombre al campo nuevo.

La columna nueva aparece al extremo derecho de la vista previa, no junto a la original.

Los valores en pantalla vienen de una muestra. Si sabes que un valor existe pero no lo ves, escríbelo. En el dataset final, quita las columnas que nadie necesita, para que los usuarios nunca vean dos campos parecidos.
