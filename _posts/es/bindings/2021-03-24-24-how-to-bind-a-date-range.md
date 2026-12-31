---
title: 'asDateRange: binding de un rango de fechas en SAQL'
description: Da a los usuarios tus opciones de fecha en un toggle y pasa inicio y fin a una consulta SAQL con asDateRange, para rangos que el widget no ofrece.
lang: es
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Rango de fechas
icon: calendar-clock
permalink: "/es/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: Mezcla partes de fecha en un filtro
- at: 1049
  label: Muestra una fecha en un widget de texto
- at: 1079
  label: Una consulta propia con rangos de fecha
- at: 1107
  label: Más ejemplos para aprender
questions:
- q: "¿Qué necesita asDateRange como entrada?"
  a: Un inicio y un fin, en una lista. Pueden ser fechas relativas como el año actual y el día actual, o fechas fijas. Si uno es null, el rango queda abierto de ese lado.
- q: "¿Qué pasa con asDateRange cuando la entrada es null?"
  a: Escribe una condición que acepta todas las fechas, así que la consulta no se filtra.
snippets:
- title: Opciones con inicio y fin
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: El filtro en la consulta SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Filtros de rango de fechas
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
El widget de fecha cubre casi todas las necesidades. A veces los usuarios quieren unos botones con tus propios rangos, como "This year so far" y "Next 30 days".

Se crea con una consulta propia y una consulta SAQL:

1. En la consulta propia, da a cada opción una etiqueta y un par de valores: el inicio y el fin.
2. Muéstrala como toggle.
3. En la consulta SAQL, haz binding al filtro con `asDateRange`. Su argumento es la fecha, escrita con los campos de año, mes y día.

Un rango incluye su primer y último día. Deja un lado vacío (`null`) para "todo hasta hoy".

Primero mira si el trabajo corresponde a los datos. Si necesitas los mismos grupos en varios dashboards, crea un campo en la receta. Un filtro normal hace el resto, y no hay binding que mantener.

Para mostrar un grupo de fecha en un widget de texto, usa `cell` con el nombre completo del campo, con tildes incluidas, y `asString`.
