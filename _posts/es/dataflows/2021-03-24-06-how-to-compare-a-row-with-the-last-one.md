---
title: 'computeRelative: compara una fila con la anterior'
description: computeRelative lee la fila anterior, siguiente o primera de un grupo. Úsalo para guardar la etapa y el monto anteriores y el cambio entre dos snapshots.
lang: es
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: Qué es computeRelative
icon: arrow-up-down
permalink: "/es/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: La misma fila o entre filas
- at: 1141
  label: Primera, anterior, actual y siguiente
- at: 1170
  label: Usos comunes
- at: 1206
  label: Los campos que vamos a crear
- at: 1239
  label: Sube el archivo de snapshots
questions:
- q: "¿Cuál es la diferencia entre computeExpression y computeRelative?"
  a: computeExpression usa campos de la misma fila. computeRelative lee el mismo campo en otras filas de un grupo ordenado, como la anterior o la primera.
- q: Da un caso de negocio para computeRelative.
  a: Mostrar qué ventas retrocedieron. Con una fila por venta por mes, puede guardar la etapa y el monto anteriores junto a los actuales, para filtrar por el cambio.
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Algunas preguntas necesitan dos filas. ¿Creció esta venta desde el mes pasado? ¿En qué etapa estaba antes? Un nodo computeExpression ve solo una fila. Un nodo computeRelative puede mirar hacia arriba y hacia abajo.

Tiene cuatro posiciones: la fila actual, la anterior, la siguiente y la primera del grupo. No hay "última", pero puedes obtenerla ordenando al revés.

Puedes hacer cosas parecidas en un dashboard con funciones de ventana. La diferencia es que un dataflow guarda la respuesta como una columna normal. Así puedes filtrar y agrupar por ella.

El ejercicio usa un archivo CSV pequeño. Tiene las mismas oportunidades, guardadas una vez al mes durante unos meses, con la etapa y el monto de ese momento. Con él crearemos tres campos:

1. La etapa anterior.
2. Si el monto subió, bajó o quedó igual.
3. El cambio en porcentaje.

Primero sube el archivo como dataset y espera a que se cree.
