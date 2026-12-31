---
title: Snapshot diario de un dataset con un dataflow
description: Salesforce muestra solo los valores de hoy. Usa un dataflow programado aparte que anexe el dataset diario a uno histórico, para informar sobre el pasado.
lang: es
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: Snapshots diarios
icon: camera
permalink: "/es/dataflows/how-to-take-a-daily-snapshot/"
video: RMf50gmKnng
start: 579.1
end: 926.1
moments:
- at: 579
  label: La idea y la opción más fácil
- at: 624
  label: Por qué usar un dataflow aparte
- at: 667
  label: 'Primera vez: copia el dataset una vez'
- at: 771
  label: Carga el dataset histórico
- at: 799
  label: Anexa las filas de hoy al historial
- at: 839
  label: Actualiza y programa, no ejecutes
- at: 909
  label: La app de plantilla de snapshots
questions:
- q: "¿Cómo mostrarías cómo se veía el pipeline el primer día de cada mes?"
  a: Guarda un snapshot del pipeline según un horario, con la fecha en cada fila, y anéxalo a un dataset histórico. Luego agrupa el gráfico por fecha de snapshot.
- q: "¿Por qué un dataflow de snapshots debe estar separado del principal?"
  a: El principal puede correr muchas veces al día, y cada ejecución agregaría otra copia. Uno separado corre solo tan seguido como quieras un snapshot.
- q: "¿Qué riesgo vigilas con snapshots diarios?"
  a: La cantidad de filas. Un dataset de 100,000 filas guardado cada día pasa de 36 millones de filas en un año. Conserva solo los campos y filas que necesitas, o guarda cada semana.
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Un dataset se reemplaza en cada ejecución, así que el ayer desaparece. Para ver una tendencia debes guardar una copia cada día.

**Configúralo una vez**
1. Crea un dataflow nuevo solo para snapshots.
2. Carga el dataset diario con un nodo edgemart y regístralo con un nombre nuevo, como "Pipeline Trended". Ejecútalo. Esto crea el dataset histórico.

**Luego cámbialo**
3. Agrega un segundo nodo edgemart que cargue el dataset histórico.
4. Anexa las filas diarias al historial.
5. Apunta el nodo register al append, para que el resultado se guarde sobre el historial.
6. Actualiza y prográmalo. No lo ejecutes ahora, o el día de hoy se guarda dos veces.

El historial crece una copia completa cada vez.

Agrega a las filas diarias un campo con la fecha del snapshot. Sin él no puedes distinguir las copias.

También hay una app de plantilla de snapshots en Create App que hace esto por ti. Pruébala primero.
