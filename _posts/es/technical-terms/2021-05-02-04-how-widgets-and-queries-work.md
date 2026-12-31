---
title: Cómo funcionan widgets y consultas en un dashboard
nav: Widgets y consultas
description: Un widget es lo que ves, un step es la consulta que está detrás. Sigue un gráfico desde la pantalla hasta el dataset, pasando por su XMD, y de vuelta.
lang: es
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: "/es/technical-terms/how-widgets-and-queries-work/"
video: gIba679YfL0
start: 323.5
end: 437.7
moments:
- at: 323
  label: Qué hay detrás de un gráfico
- at: 341
  label: Widget y step
- at: 374
  label: El camino al dataset y de vuelta
- at: 402
  label: El XMD oculto del dashboard
questions:
- q: "¿Cuál es la diferencia entre un widget y un step?"
  a: El step es la consulta que trae los datos. El widget es el gráfico, la tabla o el filtro que muestra su resultado, y varios widgets pueden usar un mismo step.
- q: Copias el JSON de un dashboard a otro y el formato condicional desaparece. ¿Por qué?
  a: El formato condicional se guarda en el XMD del dashboard, un archivo aparte, no en el JSON. Copia también ese archivo, mediante la REST API.
---
Cada gráfico de un dashboard es dos cosas. El **widget** es la imagen. El **step** es la consulta que lo alimenta. Hoy las pantallas dicen "query" donde antes decían "step", pero el JSON sigue usando "steps", así que verás las dos palabras.

Esto pasa cuando se abre un dashboard:

1. El step envía su consulta al dataset.
2. El dataset devuelve las filas que el usuario puede ver.
3. El XMD del dataset agrega etiquetas, formatos de número y colores.
4. El widget dibuja el resultado.

Un dashboard puede usar muchos datasets, y cada uno trae su propio XMD. Por eso una etiqueta que cambias en el dataset cambia en todos los dashboards que lo usan.

Un detalle sorprende a la gente. El formato condicional, como rojo por debajo de una meta, no está en el JSON del dashboard. Está en un segundo archivo, el XMD del dashboard, al que llegas por la API y no en pantalla. Recuérdalo cuando copies o muevas un dashboard a mano.
