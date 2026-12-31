---
title: Muestra y oculta una tabla con páginas de dashboard
nav: Muestra y oculta
description: Enlaza dos páginas de dashboard con los botones Show Details y Hide Details, para que una tabla parezca abrirse y cerrarse. Luego prueba ambos botones.
lang: es
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/es/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: Haz espacio para el segundo botón
- at: 245
  label: Enlaza Details de vuelta a Summary
- at: 258
  label: Prueba ambos botones en la vista previa
- at: 300
  label: Haz que se pueda hacer clic en una imagen
questions:
- q: "¿Cómo muestras u ocultas un widget en un dashboard sin escribir código?"
  a: Crea dos páginas iguales salvo por ese widget y conéctalas con widgets de enlace que van a una página del diseño.
- q: "¿Cómo haces que una imagen de un dashboard abra otra página?"
  a: Pon la imagen como fondo de un contenedor y coloca encima un widget de enlace transparente. El usuario hace clic en el enlace, pero ve la imagen.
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
links:
- title: 'Salesforce Developers: ejemplo de JSON de dashboard'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
Ya existen las dos páginas. Falta el camino entre ellas.

1. En **Summary**, selecciona el widget de enlace, elige **Page in Layout** como destino y escoge **Details**.
2. Abre **Details**. Conserva la tabla y baja los widgets para hacer sitio a un botón.
3. Agrega un widget de enlace con el texto "Hide Details" y envíalo a **Summary**.
4. Abre la vista previa del dashboard y presiona los dos botones.

Pon los dos botones exactamente en el mismo lugar. Así el ojo ve un solo botón que cambia su texto, y la tabla parece abrirse y cerrarse.

Si un botón no hace nada, revisa primero su destino. Un widget de enlace nuevo no tiene ninguna página definida, y es fácil olvidarlo en la segunda.

La misma idea funciona con una imagen. Dale a un contenedor una imagen de fondo, pon encima un enlace transparente y un clic en la imagen lleva al usuario donde quieras.
