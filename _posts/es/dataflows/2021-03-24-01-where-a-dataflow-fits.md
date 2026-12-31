---
title: Dónde encaja un dataflow
description: Un dataset puede venir de un informe, de la sincronización, de un CSV o de una API. Mira dónde queda el dataflow y por qué importa el orden de los horarios.
lang: es
section: dataflows
number: 1
slug: where-a-dataflow-fits
nav: Dónde encajan
icon: map
permalink: "/es/dataflows/where-a-dataflow-fits/"
video: fiVVRLc58Yw
start: 23.0
end: 204.8
moments:
- at: 23
  label: El mapa de todas las fuentes de datos
- at: 84
  label: Sincronización y objetos conectados
- at: 125
  label: Archivos CSV y cargas por API
- at: 149
  label: Receta o dataflow después de cargar
- at: 191
  label: Tres horarios que mantener en orden
questions:
- q: La sincronización, un dataflow y una receta corren cada noche. ¿En qué orden deben correr?
  a: Primero la sincronización, luego el dataflow o la receta que lee los objetos sincronizados y después lo que lee sus datasets. Con el orden mal, el trabajo termina sin error pero usa datos de ayer.
- q: "¿Todo dataset viene de un dataflow o una receta?"
  a: No. Una carga de CSV, un informe de Salesforce en tendencia y la External Data API pueden crear un dataset directamente.
links:
- title: 'Trailhead: extraer datos de Salesforce hacia CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Los datos pueden llegar a un dataset por cuatro caminos comunes:

- Un informe de Salesforce cuya tendencia se sigue según un horario. Escribe directo en un dataset.
- Objetos de Salesforce, o sistemas externos con un conector. La sincronización los copia primero y luego un dataflow o una receta lee la copia.
- Un archivo CSV que subes a mano.
- Una herramienta ETL o tu propio código que envía datos por la API.

Una vez que los datos están dentro, una receta o un dataflow puede combinarlos. Un dataflow también puede agregar campos mientras se crea el dataset.

Lo que la gente olvida son los tiempos. La sincronización, los dataflows y las recetas tienen cada uno su horario. Si un dataflow empieza antes de que termine la sincronización, nada falla, pero los usuarios ven números viejos. Deja suficiente tiempo entre ellos, o programa un trabajo para que empiece cuando termine el anterior.

Para trabajo nuevo, mira primero las recetas. Muchas orgs todavía usan dataflows, así que necesitas saber leerlos y corregirlos.
