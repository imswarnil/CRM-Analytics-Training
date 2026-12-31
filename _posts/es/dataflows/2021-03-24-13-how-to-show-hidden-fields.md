---
title: Muestra campos ocultos con un schema en el dataflow
description: Roles y RolePath de un nodo flatten vienen ocultos. Agrega una sección schema al JSON del dataflow para mostrarlos y respalda antes el archivo.
lang: es
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema y respaldo JSON
icon: braces
permalink: "/es/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten en la app de ventas
- at: 1238
  label: Por qué Roles y RolePath están ocultos
- at: 1276
  label: Qué hace una sección schema
- at: 1303
  label: Vista previa del JSON
- at: 1325
  label: Descarga primero un respaldo
questions:
- q: Aplanaste la jerarquía de roles, pero no encuentras el campo Roles en una lente. ¿Por qué?
  a: Flatten crea sus dos campos de salida como campos de sistema, que la interfaz oculta. Pon isSystemField en false para ellos en una sección schema y ejecuta de nuevo.
- q: "¿Qué haces antes de cambiar un dataflow en producción?"
  a: Descarga su archivo JSON. Si el cambio rompe algo, subes ese archivo y vuelves a la versión que funcionaba.
snippets:
- title: Haz visibles los campos de flatten
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
La app de la plantilla de ventas tiene un nodo flatten que funciona, así que abre su dataflow y busca "Flatten".

Después de una ejecución puedes pensar que falló, porque Roles y RolePath no aparecen en una lente. Están ahí. Flatten los marca como campos de sistema, y la interfaz los oculta. Las reglas de seguridad igual pueden usarlos.

Para mostrarlos, agrega una sección `schema` al nodo. Un schema cambia cómo se describe un campo, como su etiqueta o si está oculto. No cambia los datos. Es la misma idea que el archivo de metadatos que puedes subir con un CSV.

Encontrarás esta parte en el JSON, no en la ventana normal del nodo. Los botones de arriba permiten ver el JSON, descargarlo y subirlo.

Descárgalo antes de cada cambio, incluso uno pequeño. Toma unos segundos y es la forma más rápida de volver atrás cuando un dataflow de producción deja de funcionar.
