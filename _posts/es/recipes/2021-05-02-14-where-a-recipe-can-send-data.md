---
title: 'Salida de receta: dataset, CSV u otro sistema'
nav: Opciones de salida
description: Un nodo de salida puede escribir un dataset, un archivo CSV o filas para otro sistema. Mira para qué sirve cada uno y por qué el CSV no se descarga solo.
lang: es
section: recipes
number: 14
slug: where-a-recipe-can-send-data
icon: share
permalink: "/es/recipes/where-a-recipe-can-send-data/"
video: ZjndHJc6UHs
start: 216.7
end: 317.4
moments:
- at: 216
  label: Tres tipos de salida
- at: 233
  label: Cuándo enviar datos fuera
- at: 257
  label: Qué pasa con una salida CSV
- at: 289
  label: El usuario que puede descargarla
questions:
- q: "¿Cómo obtiene alguien el archivo después de que una receta escribe en CSV?"
  a: Los archivos se guardan en Salesforce. El usuario que nombraste en el nodo de salida los descarga por la API pública, por ejemplo con una herramienta de desarrollador.
- q: "¿Puede una receta escribir más de un resultado?"
  a: Sí. Divide la receta en ramas y dale a cada una su nodo de salida. Así el origen se carga una vez, más barato que dos recetas que leen los mismos datos.
---
El nodo Output decide a dónde va el resultado.

- **Dataset.** La opción normal, para dashboards y lentes.
- **Output connection.** Envía las filas a otro sistema. El video menciona Snowflake y Amazon S3. Ahora hay más, como Azure Data Lake y el propio Salesforce.
- **CSV.** Escribe las filas en uno o más archivos.

La opción CSV sorprende, porque no llega ningún archivo a tu computadora. Salesforce guarda el resultado y lo recoges por la API. En el nodo eliges:

1. El usuario que puede descargar los archivos.
2. Si el archivo tiene fila de encabezado.
3. Cómo dividir un resultado grande en varios archivos.

Si se divide, descargas cada parte y las juntas tú.

Así que la salida CSV conviene a un desarrollador o a un script programado. Para un archivo pequeño de vez en cuando, es más fácil exportar desde una lente. Si los datos van cada noche al mismo sistema, usa una conexión de salida y olvida los archivos.
