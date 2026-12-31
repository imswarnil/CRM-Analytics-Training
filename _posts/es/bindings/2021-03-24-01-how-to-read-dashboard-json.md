---
title: 'JSON de un dashboard: cómo leerlo'
description: Abre el JSON detrás de un dashboard de CRM Analytics y encuentra widgets, consultas, filtros globales y fuentes conectadas, donde van los bindings.
lang: es
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: JSON del dashboard
icon: braces
permalink: "/es/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: Abre el JSON de un dashboard
- at: 77
  label: Qué pasa al cargar un dashboard
- at: 126
  label: Consultas que van a la fuente en vivo
- at: 230
  label: Recorrido por un archivo de dashboard real
- at: 283
  label: Steps y widgets
- at: 333
  label: Cómo un widget nombra su consulta
questions:
- q: "¿Dónde miras en el JSON cuando un gráfico muestra datos equivocados?"
  a: Primero busca el widget y lee su propiedad step. Luego busca ese nombre en steps, donde están la consulta, sus filtros y su tipo.
- q: "¿Cuál es la diferencia entre un step y un widget?"
  a: Un step es la consulta que trae los datos. Un widget es lo que ve el usuario, como un gráfico o una tabla, y apunta a un step.
- q: "¿Cómo reconoces un filtro global en el JSON del dashboard?"
  a: Está en la sección filters al nivel del nodo state, no dentro de la consulta de un step.
snippets:
- title: Las partes de un archivo de dashboard
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Guía para desarrolladores del JSON de dashboards
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Cada dashboard se guarda como un archivo JSON. En modo edición, presiona Ctrl+E, o Cmd+E en Mac, para abrirlo. Necesitas acceso de edición al dashboard.

Estas partes importan para los bindings:

- **steps**: las consultas. La pantalla ahora dice "query", pero el archivo aún dice "step".
- **widgets**: gráficos, tablas, botones (toggle) y texto, cada uno con sus ajustes.
- **filters**: los filtros globales del dashboard.
- **dataSourceLinks**: las conexiones entre datasets.
- **datasets**: el nombre y el ID de cada dataset en uso.

Un widget no guarda datos. Su propiedad step da el nombre de una consulta, y ese nombre te lleva al lugar correcto en steps. La mayoría de los cambios empiezan con esta pequeña búsqueda.

Las etiquetas, formatos de número y colores también pueden venir del XMD del dataset, así que no esperes encontrar todo en este archivo.

Guarda el dashboard antes de cambiar su JSON. Una coma que falte basta para romperlo.
