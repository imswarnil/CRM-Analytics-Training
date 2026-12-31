---
title: Quita filas duplicadas en un dataflow
description: Conserva solo la última fila de cada registro. Ordena por fecha descendente, marca la más nueva con computeRelative y usa un nodo filter para el resto.
lang: es
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: Quita duplicados
icon: copy-x
permalink: "/es/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'La meta: una fila por oportunidad'
- at: 58
  label: Agrega un segundo nodo computeRelative
- at: 86
  label: Ordena descendente para que la nueva vaya primero
- at: 177
  label: Mira cómo funciona la marca
- at: 254
  label: Filtra por la marca
- at: 344
  label: Revisa ambos datasets
questions:
- q: "¿Cómo conservas solo el último registro por cliente en un dataflow?"
  a: Particiona por cliente y ordena por fecha descendente en un nodo computeRelative. Marca la fila que no tiene fila anterior y conserva solo las marcadas con un nodo filter.
- q: "¿Cómo escribes un nodo filter que conserve las filas donde Status es Open?"
  a: Status:EQ:Open, sin comillas. La comparación distingue mayúsculas y minúsculas. También puedes activar Use SAQL y escribir una condición SAQL.
snippets:
- title: 'Nodo filter: conserva la fila más nueva'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Tienes varias filas por oportunidad y quieres solo la más nueva. No hay una función "last", así que ordena al revés.

1. Agrega un nodo computeRelative desde el mismo dataset cargado.
2. Particiona por oportunidad y ordena por fecha de snapshot, **descendente**. Ahora la fila más nueva es la primera de su grupo.
3. Agrega un campo llamado DupFlag. Toma el nombre de la oportunidad de la fila anterior, con "N/A" como predeterminado.
4. La fila más nueva no tiene nada antes, así que recibe "N/A". Cada fila más antigua recibe un nombre.
5. Agrega un nodo filter con `DupFlag:EQ:N/A`.
6. Registra el resultado como un dataset nuevo.

Un dataset cargado puede alimentar dos ramas. No tienes que cargarlo otra vez.

El filtro tiene su propia sintaxis corta sin comillas. Las mayúsculas y minúsculas importan. Si el resultado sale vacío, revisa eso primero.

Después de ejecutar, abre ambos datasets como tabla. El primero tiene todos los meses. El segundo debe tener una fila por oportunidad.
