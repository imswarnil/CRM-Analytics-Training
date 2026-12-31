---
title: Conecta partes de fecha entre dos datasets
description: El filtro de fecha sirve en ambos datasets, pero un clic en la barra de un mes no. Conecta los campos de año y mes que el gráfico envía de verdad.
lang: es
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: Conecta fechas
icon: calendar-range
permalink: "/es/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: Prepara partes de fecha en los datos
- at: 784
  label: Fechas conectadas y filtro de fecha
- at: 828
  label: Un clic en un mes no hace nada
- at: 856
  label: El nombre real de un grupo de fecha
- at: 894
  label: Edita la conexión en el JSON
- at: 984
  label: Prueba el clic
questions:
- q: Dos datasets están conectados por Close Date, pero un clic en la barra de un mes no filtra el otro gráfico. ¿Por qué?
  a: El gráfico envía el campo combinado de año y mes, no la fecha. Ese campo combinado necesita su propia conexión.
- q: ¿Dónde debes calcular un grupo de fecha como "This week" o "Late"?
  a: En la receta o dataflow. Se vuelve un campo normal por el que todos pueden filtrar, y no hace falta binding.
snippets:
- title: Una conexión por año y mes
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
Dos datasets están conectados por la fecha de cierre. El filtro de fecha de arriba cambia ambos gráficos, como se esperaba. Pero un clic en la barra de un mes cambia solo su propio dataset.

La razón es lo que envía el gráfico. Un gráfico agrupado por año y mes no envía una fecha. Envía un campo combinado con tres tildes en el medio, `CloseDate_Year~~~CloseDate_Month`. Tu conexión no lo contiene.

1. Mira la consulta del gráfico y copia el nombre del grupo de fecha.
2. Abre el JSON y busca `dataSourceLinks`.
3. Copia la conexión de la fecha y pégala como una nueva.
4. En la copia, usa el nombre de año y mes para cada dataset.

Conserva también la original. El filtro de fecha aún la necesita. El video la cambia directamente para ahorrar tiempo.

Si un gráfico agrupa por trimestre, haz una conexión para el nombre del trimestre. Para tus propios grupos de fecha, agrega un campo en la receta y conéctalo.
