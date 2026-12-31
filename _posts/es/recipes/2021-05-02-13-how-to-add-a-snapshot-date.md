---
title: Planea un snapshot de datos y agrega la fecha
nav: Fecha del snapshot
description: Elige entre la app de plantilla de snapshots y tu propia receta, y marca cada fila con la fecha de ejecución para distinguir las copias.
lang: es
section: recipes
number: 13
slug: how-to-add-a-snapshot-date
icon: camera
permalink: "/es/recipes/how-to-add-a-snapshot-date/"
video: ZjndHJc6UHs
start: 11.8
end: 216.9
moments:
- at: 11
  label: Lo que construimos aquí
- at: 28
  label: La plantilla de app de snapshots
- at: 76
  label: Carga el dataset diario
- at: 126
  label: Ejecútala con su propio horario
- at: 169
  label: Agrega la fecha del snapshot
questions:
- q: "¿Cuándo crearías snapshots en una receta y no con la app de plantilla?"
  a: 'Cuando necesitas control: uniones, filtros propios, campos extra o tu regla para borrar filas viejas. Para un historial simple de pocos campos, la plantilla es más rápida.'
- q: El dataset de origen se actualiza cada hora. ¿Cada cuánto debe correr la receta de snapshot?
  a: Tan seguido como el negocio necesite un punto en la tendencia, a menudo una vez al día o por semana. Tiene su propio horario y no sigue al origen.
snippets:
- title: 'Fecha del snapshot (tipo de salida: fecha y hora)'
  lang: text
  code: 'now()

    '
---
Un dataset muestra cómo están las cosas ahora. Para ver cómo se veía el pipeline el mes pasado, debes guardar copias a medida que pasa el tiempo.

Hay dos formas. **La app de plantilla:** elige Create, luego App, y busca la plantilla de snapshots. Pregunta qué dataset u objeto copiar, qué campos y cuánto tiempo conservarlos, y además te da un dashboard. Prueba esto primero.

**Tu propia receta:** más trabajo, pero decides todo.

1. Crea una receta que lea el dataset que quieres seguir.
2. Agrega un nodo Transform con una fórmula propia que devuelva la hora de la ejecución, `now()`. Define el tipo de salida como fecha y hora.
3. Llama al campo "Snapshot Date". Cada fila lleva ahora el día en que se copió.

Mantén esta receta separada de la que crea el dataset. El origen puede actualizarse diez veces al día mientras guardas una copia.

Decide la frecuencia antes de empezar. No puedes volver atrás y guardar un día que te perdiste.
