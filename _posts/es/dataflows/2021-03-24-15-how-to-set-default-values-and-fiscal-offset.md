---
title: Valores predeterminados y desfase del mes fiscal en un dataflow
description: Selecciona un campo que falta en el nodo sfdcDigest, define el desfase del mes fiscal en las fechas y reemplaza las dimensiones vacías por un valor como N/A.
lang: es
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Predeterminados y año fiscal
icon: calendar-cog
permalink: "/es/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: Agrega un campo que falta
- at: 1499
  label: Define el desfase del mes fiscal
- at: 1521
  label: Valores predeterminados para dimensiones
- at: 1542
  label: Campos multivalor
questions:
- q: El año fiscal de la empresa empieza en octubre. ¿Qué cambias?
  a: Pon el desfase del mes fiscal en 9 en los campos de fecha del dataflow. Usa el mismo en todas las fechas de un dataset, o los filtros fiscales pueden dar resultados erróneos.
- q: Faltan algunas filas en un gráfico de barras agrupado por región. ¿Cuál puede ser la causa?
  a: Filas con región null. Dale a la dimensión un valor predeterminado como N/A, para que aparezcan como su propio grupo.
links:
- title: 'Trailhead: extraer datos de Salesforce a CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
El nodo sfdcDigest es donde configuras los campos que lees de Salesforce. Haz clic en el nodo para cambiarlos.

- **Campo que falta:** abre la lista de campos, selecciona el campo y pasa a los nodos siguientes.
- **Año fiscal:** abre un campo de fecha y define el desfase del mes fiscal. Es la cantidad de meses después de enero, así que octubre es 9.
- **Valor predeterminado:** dale a cada dimensión uno como "N/A". Los valores vacíos pueden estropear tus grupos, y un gráfico de barras quizá no te muestre que están ahí.
- **Campo multivalor:** márcalo como multivalor y define el separador.

Un cambio en el nodo digest llega a todos los nodos que están debajo. Actualiza el dataflow, ejecútalo y revisa los valores nuevos en el dataset.
