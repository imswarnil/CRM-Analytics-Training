---
title: Une dos datasets en una receta con un lookup
nav: Lookup de dos datasets
description: Carga dos datasets como nodos de entrada, arrastra uno sobre otro y elige Lookup. Aprende qué va a la izquierda, qué clave usar y para qué es el prefijo.
lang: es
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/es/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: Dos formas de abrir una receta nueva
- at: 190
  label: Elige los dos datasets
- at: 243
  label: Decide qué lado va a la izquierda
- at: 292
  label: Relaciona los campos clave
- at: 304
  label: Prefijo y lookup simple
questions:
- q: En un lookup de receta, ¿qué entrada debe ir a la izquierda?
  a: La que tiene las filas que quieres conservar, porque el lookup le agrega columnas. Cada fila izquierda se queda, aunque nada coincida.
- q: "¿Por qué es arriesgado unir por un nombre?"
  a: Los nombres se repiten, cambian y tienen diferencias de escritura. Un ID de registro es único y estable, así que úsalo siempre que ambos lados lo tengan.
links:
- title: 'Trailhead: prepara tus datos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Tienes oportunidades con propietario y cuenta en un dataset, y montos de un archivo CSV en otro. Una receta puede ponerlos en una fila.

1. En Data Manager, crea una receta nueva y agrega ambos datasets como datos de entrada. Si varios tienen nombres parecidos, revisa la fecha antes de elegir.
2. Pon el dataset principal a la izquierda. Aquí son las oportunidades.
3. Arrastra la segunda entrada sobre la primera y suéltala en **Join**.
4. Deja el tipo en **Lookup**.
5. Elige el campo que relaciona en cada lado.
6. Escribe un prefijo, como "External", para los campos que vienen de la derecha. Haz clic en Apply.

El ejercicio relaciona por el nombre de la oportunidad porque el archivo no tiene ID. En un proyecto real, pide el ID del registro en el archivo. Dos ventas con el mismo nombre recibirían el mismo monto externo.

Los buenos nombres de datasets ahorran tiempo aquí. "Opportunities v2 final" no le dice nada a la siguiente persona.
