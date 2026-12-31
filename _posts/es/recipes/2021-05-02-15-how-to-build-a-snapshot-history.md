---
title: Crea un historial de snapshots con un nodo Append
nav: Anexa y recorta
description: Ejecuta la receta una vez para crear el dataset histórico y luego anexa cada copia nueva. Prográmala y borra filas viejas antes de que crezca demasiado.
lang: es
section: recipes
number: 15
slug: how-to-build-a-snapshot-history
icon: layers
permalink: "/es/recipes/how-to-build-a-snapshot-history/"
video: ZjndHJc6UHs
start: 317.2
end: 620.3
moments:
- at: 317
  label: Ejecuta una vez para crear el dataset
- at: 372
  label: Carga el historial como entrada
- at: 438
  label: Append, no join
- at: 488
  label: Haz coincidir los campos
- at: 515
  label: Programa los snapshots
- at: 570
  label: Quita las filas viejas
questions:
- q: "¿Por qué se anexan los snapshots y no se unen con join?"
  a: Cada snapshot es el mismo conjunto de registros en otra fecha. Van uno debajo del otro como filas nuevas. Un join los pondría lado a lado como columnas.
- q: La receta de snapshot corrió dos veces hoy. ¿Qué efecto tiene?
  a: Las filas de hoy están dos veces en el historial, así que las sumas de esa fecha se duplican. Quita una copia y ejecuta la receta solo por horario.
- q: "¿Cómo conservas solo un año de historial?"
  a: Ejecuta por horario una segunda receta. Lee el historial, filtra por la fecha del snapshot y guarda el resultado con el mismo nombre de dataset.
links:
- title: 'Salesforce Blogger: buenas prácticas de la plataforma de datos'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
El dataset histórico no puede ser una entrada hasta que exista. Así que lo construyes en dos rondas.

**Ronda uno.** Lee el origen, agrega la fecha del snapshot y escribe en un dataset nuevo. Ejecútala una vez.

**Ronda dos.** Edita la misma receta:

1. Agrega el dataset histórico nuevo como segunda entrada.
2. Conecta los dos con **Append**, no con Join.
3. Comprueba que cada campo quede debajo de su pareja.
4. Deja igual el nombre de salida, para que las filas viejas y nuevas se guarden juntas.
5. Guarda, pero no ejecutes. El día de hoy ya está ahí.
6. Prográmala desde mañana.

Con 500 filas el primer día y 400 el segundo, el historial tiene 900.

La cantidad de filas es el riesgo. Filtra por la fecha del snapshot de vez en cuando y conserva, por ejemplo, un año.

Desde el video, el nodo Output tiene una opción llamada **Existing Dataset** que puede anexar filas directamente. Una ejecución doble igual da duplicados.
