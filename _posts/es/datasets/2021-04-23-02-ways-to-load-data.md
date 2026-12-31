---
title: Formas de cargar datos
nav: Cómo cargar datos
description: Compara la sincronización, los informes en tendencia, la carga de CSV, las herramientas ETL y las conexiones de salida, y mira qué vía conviene a cada dato.
lang: es
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/es/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: El panorama completo de los datos
- at: 164
  label: Sigue la tendencia de un informe
- at: 239
  label: La sincronización como zona intermedia
- at: 278
  label: Dataset builder y recetas
- at: 307
  label: Herramientas ETL y la API
- at: 338
  label: Envía datos otra vez hacia fuera
questions:
- q: "¿Cuál es el beneficio de la sincronización incremental?"
  a: Trae solo los registros que cambiaron desde la última sincronización, así que los trabajos terminan antes y pueden correr más seguido que una recarga completa.
- q: "¿Cómo puede un usuario guardar el historial de un informe de Salesforce sin crear una receta?"
  a: Con la opción de seguir la tendencia de un informe en Analytics. Ejecuta el informe según un horario y agrega cada resultado a un dataset. Es simple, pero da poco control sobre los datos.
- q: "¿CRM Analytics puede enviar datos a otros sistemas?"
  a: Sí. Una receta puede escribir su resultado en una conexión de salida como Snowflake o Amazon S3, no solo en un dataset.
links:
- title: 'Trailhead: extraer datos externos hacia CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
Los datos pueden llegar a un dataset por varias vías:

- **La sincronización de datos** copia objetos de Salesforce, o tablas de otras nubes, a una zona intermedia. Ahí cada objeto queda aparte. Luego una receta o un dataflow los combina en un dataset.
- **Seguir la tendencia de un informe** ejecuta un informe de Salesforce existente cada día, semana o mes y guarda cada resultado. Necesita su propio permiso.
- **La carga de un CSV** es una carga manual, de una sola vez.
- **Las herramientas ETL y la API** envían datos directo a un dataset desde sistemas que administras en otra parte.

También funciona en sentido contrario. Las conexiones de salida permiten enviar datos preparados a lugares como Snowflake o Amazon S3.

La sincronización es la vía que más usarás. Puede correr seguido, y una incremental trae solo lo que cambió. Los informes en tendencia son prácticos si ya vives en los informes, pero dan poco control.

Ten presente el orden: primero la sincronización, luego la receta o el dataflow. Si la receta corre antes de que termine la sincronización, tu dataset nuevo se crea con registros viejos.
