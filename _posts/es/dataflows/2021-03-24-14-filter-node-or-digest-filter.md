---
title: "¿Nodo filter o filtro en sfdcDigest?"
description: Un filtro en el nodo sfdcDigest puede quitar filas de otros datasets. Usa un nodo filter y aprende a definir valores predeterminados y el año fiscal.
lang: es
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Filter node o digest
icon: funnel
permalink: "/es/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: Agrega un nodo filter
- at: 1410
  label: El riesgo de filtrar en el digest
- at: 1473
  label: Filtra en el origen a propósito
- at: 1486
  label: Agrega un campo que falta
- at: 1499
  label: Define el desfase del mes fiscal
- at: 1521
  label: Valores predeterminados para dimensiones
questions:
- q: "¿En qué niveles puedes filtrar datos de Salesforce antes de que lleguen a un dataset?"
  a: En el objeto conectado, lo que quita las filas para todo lo que lo usa, o en un nodo filter, que afecta solo esa rama del dataflow.
- q: El año fiscal de la empresa empieza en octubre. ¿Qué cambias?
  a: Pon el desfase del mes fiscal en 9 en los campos de fecha del dataflow. Usa el mismo en todas las fechas de un dataset, o los filtros fiscales pueden fallar.
- q: Faltan filas en un gráfico de barras agrupado por región. ¿Cuál podría ser la causa?
  a: Filas con región null. Dale a la dimensión un valor predeterminado como N/A, para que aparezcan como su propio grupo.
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
- title: 'Trailhead: extraer datos de Salesforce hacia CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
El nodo sfdcDigest tiene un cuadro para condiciones de filtro. Ten cuidado con él. Con la sincronización de datos, muchos dataflows pueden compartir un objeto sincronizado. Si limitas las oportunidades a este año para tu dataset, otro equipo que necesita todos los años puede perder filas y no sabrá por qué.

Una regla simple:

- Para filtrar **un dataset**, agrega un nodo filter después del digest.
- Para dejar filas fuera de **todos los datasets**, filtra el objeto conectado en los ajustes de sincronización. Hazlo a propósito y avisa a los demás.

El nodo digest sigue siendo el lugar para configurar campos:

- **Campo que falta:** selecciónalo aquí y pasa a los nodos siguientes.
- **Año fiscal:** abre un campo de fecha y define el desfase del mes fiscal. Es la cantidad de meses después de enero, así que octubre es 9.
- **Valor predeterminado:** dale a cada dimensión uno como "N/A". Los valores vacíos pueden desaparecer de los grupos.
- **Lista de selección múltiple:** márcala como multivalor y define el separador.
