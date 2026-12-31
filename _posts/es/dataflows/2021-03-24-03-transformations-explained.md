---
title: Transformaciones de dataflow explicadas de forma simple
description: 'Qué hace cada nodo de dataflow: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update y register, y cuándo usarlos.'
lang: es
section: dataflows
number: 3
slug: transformations-explained
nav: Las transformaciones
icon: shapes
permalink: "/es/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Dataset builder
- at: 449
  label: sfdcDigest lee un objeto de Salesforce
- at: 550
  label: Edgemart carga un dataset terminado
- at: 570
  label: Append y augment
- at: 616
  label: Dos formas de calcular un campo
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: "¿Cuál es la diferencia entre append y augment?"
  a: 'Append pone las filas de un origen debajo de las de otro. Augment es un lookup: conserva las filas del origen izquierdo y agrega columnas del derecho por una clave.'
- q: En un augment de oportunidades con cuentas, ¿cuál es el origen izquierdo?
  a: Las oportunidades. El origen izquierdo define las filas que conservas, y los campos de la cuenta se buscan desde la derecha.
- q: "¿Cuándo necesitas un nodo edgemart?"
  a: Cuando el dataflow tiene que leer un dataset que ya existe, como uno hecho desde un CSV o por otro dataflow.
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: estudia la capa de datos'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Leer datos**
- `sfdcDigest` lee campos de un objeto de Salesforce.
- `digest` lee un objeto sincronizado desde una conexión externa.
- `edgemart` carga un dataset que ya existe, por ejemplo una carga de CSV.

**Combinar**
- `append` apila filas.
- `augment` busca columnas extra por una clave. Deja los registros detallados a la izquierda, así que las oportunidades van a la izquierda y las cuentas a la derecha.

**Cambiar**
- `computeExpression` crea un campo con valores de la misma fila.
- `computeRelative` crea un campo con otras filas, como la anterior.
- `dim2mea` convierte una dimensión en medida.
- `flatten` escribe una jerarquía en una fila.
- `filter` conserva algunas filas, `sliceDataset` quita o conserva columnas y `update` reemplaza valores con un lookup.

**Guardar**
- `sfdcRegister` escribe el resultado como dataset.

El dataset builder es un atajo que escribe por ti los nodos digest, augment y register. Si construyes a mano, no olvides el nodo register. Sin él, el trabajo se hace en memoria y luego se pierde.
