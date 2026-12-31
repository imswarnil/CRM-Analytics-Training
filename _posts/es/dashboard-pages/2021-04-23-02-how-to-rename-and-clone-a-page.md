---
title: Renombra y clona una página de dashboard
nav: Renombra y clona
description: Renombra la primera página del dashboard, clónala con todos sus widgets en su lugar, quita la tabla de una copia y enlaza Summary con Details.
lang: es
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/es/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 98.0
end: 224.3
moments:
- at: 98
  label: El dashboard antes del cambio
- at: 120
  label: Renombra la página a Summary
- at: 134
  label: Clónala como Details
- at: 160
  label: Borra la tabla y agrega un enlace
- at: 187
  label: Pon un ícono en el botón
- at: 212
  label: Enlaza el botón a Details
questions:
- q: "¿Por qué clonar una página en vez de agregar una vacía?"
  a: El clon mantiene cada widget en la misma posición. Cuando el usuario pasa de una página a otra, solo parece moverse la parte que cambiaste.
- q: Necesitas el mismo filtro en varias páginas del dashboard. ¿Qué haces?
  a: Pon el widget de filtro en cada página y haz que las copias usen la misma consulta. Así la selección se mantiene cuando el usuario cambia de página.
snippets:
- title: Un widget de enlace que abre otra página (JSON del dashboard)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
---
Se parte de una página con dos widgets arriba, una tabla de valores en el centro y un gráfico debajo. La meta es una página de resumen sin la tabla y una de detalle con ella.

1. Abre el menú en la pestaña de la página, que al principio se llama Untitled, y renómbrala **Summary**.
2. Abre el menú otra vez y elige clonar la página. La copia tiene los mismos widgets en los mismos lugares.
3. Renombra la copia **Details**.
4. Vuelve a **Summary**, selecciona la tabla de valores y bórrala.
5. Arrastra un widget **Link** y sube los demás widgets para llenar el hueco.
6. Escribe el texto del botón, por ejemplo "Show Details". Un emoji pegado sirve de ícono.
7. Define el destino del enlace como **Page in Layout** y escoge **Details**.

Clona antes de empezar a borrar. Si creas la segunda página desde cero, pequeñas diferencias de posición hacen que la pantalla salte cuando la gente cambia de página.

Revisa en qué pestaña estás antes de borrar la tabla. En ese momento las dos páginas se ven iguales.
