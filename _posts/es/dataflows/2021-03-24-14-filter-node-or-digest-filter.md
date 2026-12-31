---
title: "¿Nodo filter del dataflow o filtro en sfdcDigest?"
description: Un filtro en el nodo sfdcDigest puede quitar filas de otros datasets también. Mira cuándo usar un nodo filter y cuándo filtrar el objeto de origen.
lang: es
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Filter node o digest
icon: funnel
permalink: "/es/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Agrega un nodo filter
- at: 1410
  label: El riesgo de filtrar en el digest
- at: 1473
  label: Filtra en el origen a propósito
questions:
- q: "¿En qué niveles puedes filtrar datos de Salesforce antes de que lleguen a un dataset?"
  a: En el objeto conectado, lo que quita las filas para todo lo que lo usa, o en un nodo filter, que afecta solo esa rama del dataflow.
- q: "¿Por qué un filtro en el nodo sfdcDigest puede sorprender a otro equipo?"
  a: La sincronización de datos puede alimentar muchos dataflows con un mismo objeto sincronizado. Un filtro puesto ahí puede quitar filas que otro dataset necesita.
snippets:
- title: Nodo filter con SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: extraer datos de Salesforce a CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
El nodo sfdcDigest tiene un cuadro para condiciones de filtro. Ten cuidado con él. Con la sincronización de datos, muchos dataflows pueden compartir un objeto sincronizado. Si limitas las oportunidades a este año para tu dataset, otro equipo que necesita todos los años puede perder filas y no sabrá por qué.

Una regla simple:

- Para filtrar **un dataset**, agrega un nodo filter después del digest.
- Para dejar filas fuera de **todos los datasets**, filtra el objeto conectado en los ajustes de sincronización. Hazlo a propósito y avisa a los demás.
