---
title: 'Agrupación dinámica: configura el toggle'
description: 'Prepara un gráfico que cambia su agrupación: crea la consulta del gráfico y una propia con nombres de API, agrega un toggle y exige la selección.'
lang: es
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: Toggle de agrupación
icon: toggle-left
permalink: "/es/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: El caso de uso
- at: 95
  label: Lo que queremos construir
- at: 126
  label: Crea la consulta del gráfico
- at: 204
  label: Crea la consulta propia
- at: 230
  label: Usa los nombres de API de los campos
- at: 287
  label: Mira ambas consultas en el JSON
- at: 331
  label: Haz obligatoria la selección
questions:
- q: "¿Por qué los valores de una agrupación dinámica deben ser nombres de API?"
  a: El valor reemplaza al campo en la consulta, y la consulta solo conoce nombres de API. La etiqueta es solo para el toggle que ven los usuarios.
- q: "¿Por qué el toggle de agrupación debe ser de selección única (obligatoria)?"
  a: Un gráfico que usa el binding necesita siempre una agrupación. Si el usuario pudiera limpiar el toggle, el binding no devolvería nada y el gráfico fallaría.
snippets:
- title: La consulta propia detrás del toggle
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: Haz binding de una consulta propia con otras
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
La meta es un gráfico y un toggle. Eliges "Type" y las barras muestran tipos de cuenta. Eliges "Industry" y el mismo gráfico muestra industrias.

1. Crea una consulta sobre un dataset con ambos campos. Agrúpala por tipo de cuenta y ponle un nombre claro, porque el binding usará su ID.
2. Crea una consulta propia para las opciones. El display es lo que leen los usuarios. El value es el nombre de API del campo, por ejemplo `AccountId.Type`.
3. Pon un toggle en el dashboard y conéctalo a la consulta propia.
4. Define el tipo de selección de esa consulta como selección única, obligatoria.
5. Guarda el dashboard antes de tocar el JSON.

El value debe coincidir exactamente con el nombre de API, con las mismas mayúsculas. Un pequeño error de escritura aquí parece después un binding roto.

Anota el ID de cada consulta. El diseñador a menudo agrega un número al nombre que escribes, como `_1`.
