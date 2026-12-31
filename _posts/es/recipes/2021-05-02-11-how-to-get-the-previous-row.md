---
title: Obtén la fila anterior con lag en una receta
nav: Fila anterior con lag
description: Activa la fórmula de varias filas y usa lag para leer la fila anterior. Particiona por oportunidad y ordena por fecha, o tomarás el valor de otra venta.
lang: es
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/es/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: Snapshots de las mismas ventas
- at: 605
  label: El monto anterior
- at: 646
  label: Activa la fórmula de varias filas
- at: 764
  label: Particiona por oportunidad
- at: 789
  label: Ordena por fecha del snapshot
- at: 873
  label: Haz lo mismo con la etapa
questions:
- q: "¿Qué es una función de ventana en una receta?"
  a: Una fórmula que puede leer otras filas del mismo grupo, como la anterior o un total acumulado. A diferencia de un agregado, conserva todas las filas.
- q: Lag devuelve el monto de otra oportunidad. ¿Qué está mal?
  a: Falta la partición o usa el campo equivocado. Particiona por ID de oportunidad para que la fórmula nunca lea de una venta a otra.
snippets:
- title: Monto anterior (Multiple row formula activado)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: buenas prácticas de la plataforma de datos'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
El archivo de ejemplo tiene las mismas pocas oportunidades en varias fechas. En cada fila quieres ver cuál era el monto en la fecha anterior.

Una fórmula normal ve una fila a la vez. Para leer otras filas, abre **Custom Formula** y activa **Multiple row formula**. Luego define:

- **Fórmula:** `lag(Amount)`, que lee la fila anterior.
- **Partition by:** la oportunidad. Las filas se mantienen en grupos separados, así una venta nunca toma el valor de otra.
- **Order by:** la fecha del snapshot, ascendente. "Anterior" no significa nada sin un orden.

Elige el tipo de salida, llama al campo "Previous Amount" y haz clic en Apply. Haz lo mismo con el campo de etapa y elige texto como salida.

La primera fila de cada venta no tiene nada antes, así que es null. Eso no es cero. En texto puedes poner un predeterminado como "N/A".

`lead` funciona igual en sentido contrario. Salesforce lista las demás, como `first_value` y `rank`, en su página de ayuda sobre funciones de ventana.
