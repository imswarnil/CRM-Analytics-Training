---
title: "¿Qué es un archivo XMD?"
nav: Qué guarda el XMD
description: El archivo XMD guarda etiquetas, colores, formatos de número y columnas predeterminadas de un dataset. Mira cómo el panel Fields lo cambia por ti.
lang: es
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/es/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: Un XMD para cada dataset
- at: 16
  label: Edítalo desde el panel Fields
- at: 28
  label: El permiso que necesitas
- at: 42
  label: Etiquetas, colores y formatos
questions:
- q: "¿Tienes que escribir JSON para cambiar el XMD de un dataset?"
  a: Rara vez. El panel Fields de una lente cubre casi todo. El archivo lo editas para lo demás, como ocultar un campo de la lista de campos.
- q: Subes un archivo XMD con una sola etiqueta nueva. ¿Qué pasa con los otros ajustes?
  a: Se pierden. Una carga reemplaza todas las personalizaciones del dataset, así que descarga el archivo actual, cámbialo y sube el archivo completo.
- q: "¿Ocultar un campo en el XMD es una forma de protegerlo?"
  a: No. Solo desaparece de la lista de campos. La gente puede seguir usándolo en SAQL, en el JSON del dashboard o por la API.
snippets:
- title: Etiqueta y formato de moneda para una medida
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers: configurar el XMD de un dataset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers: dar formato a campos y valores'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD significa metadatos extendidos. Cada dataset tiene su propio archivo XMD, un archivo JSON que dice cómo se ven sus campos. Los datos en sí no cambian.

Guarda:

- etiquetas de campos y valores
- colores de valores, como verde para Closed Won
- formatos de número, también para medidas que calculas en una consulta
- las columnas predeterminadas de una tabla de valores

No necesitas abrir el archivo para esto. Explora el dataset en una lente, abre **Fields** y haz el cambio. CRM Analytics lo escribe en el XMD. El editor de consultas dentro de un dashboard no ofrece esto, así que ve a la lente.

Para todo lo demás, abre la página de edición del dataset, descarga el XMD, cámbialo en un editor de texto y súbelo. Necesitas el permiso para editar dataflows o para cargar datos externos.

Una carga reemplaza el archivo entero. Si tu versión no es válida, el formato vuelve a los valores predeterminados. Guarda una copia de la última buena.
