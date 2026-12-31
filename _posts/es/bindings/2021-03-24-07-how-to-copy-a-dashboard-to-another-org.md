---
title: Copia un dashboard a otra org con JSON
description: 'Lleva a mano un dashboard a otra org: carga el dataset, busca su nuevo ID, reemplaza el ID viejo en el JSON y pega el archivo en un dashboard vacío.'
lang: es
section: bindings
number: 7
slug: how-to-copy-a-dashboard-to-another-org
nav: Copia un dashboard
icon: copy
permalink: "/es/bindings/how-to-copy-a-dashboard-to-another-org/"
video: cTMxqvR6Txc
start: 0.2
end: 298.6
moments:
- at: 0
  label: El plan en breve
- at: 54
  label: Crea el dataset desde un archivo CSV
- at: 120
  label: Por qué el ID del dataset es un problema
- at: 148
  label: Busca el ID en tu org
- at: 205
  label: Reemplaza el ID viejo en todas partes
- at: 268
  label: Pégalo en un dashboard vacío
questions:
- q: Un dashboard pegado muestra errores en todos los widgets. ¿Qué revisas primero?
  a: El ID y nombre del dataset en el JSON. El ID es distinto en cada org, así que el viejo no apunta a nada.
- q: "¿Cómo encuentras el ID de un dataset para el JSON del dashboard?"
  a: Haz una consulta pequeña sobre ese dataset en cualquier dashboard y abre el JSON. La sección datasets del final muestra el nombre y el ID.
snippets:
- title: Lo que buscas en el archivo
  lang: json
  code: |
    "datasets": [
      {
        "id": "0FbXX0000000001CAA",
        "label": "Sample Data Bindings 101",
        "name": "Sample_Data_Bindings_101"
      }
    ]
---
El dashboard de práctica para bindings viene de otra org. Puedes traerlo a la tuya a mano.

1. Crea el dataset desde el archivo CSV. Deja el nombre sugerido, así solo cambiará el ID.
2. Abre el archivo del dashboard en un editor de JSON.
3. En tu org, haz un dashboard vacío, agrega una consulta sobre el dataset nuevo y abre su JSON.
4. Copia el ID del dataset del final de ese archivo.
5. En el editor, reemplaza cada copia del ID viejo por el nuevo. Busca otra vez para comprobar que no quede ninguna.
6. Copia todo el archivo, pégalo sobre el JSON de tu dashboard vacío y elige Done.

Cada org genera su ID, y aparece en cada consulta. Por eso una copia olvidada te da un widget roto.

Esto está bien para practicar o para un solo dashboard. Para publicaciones reales, usa change sets u otra herramienta de despliegue, así nada depende de copiar y pegar.
