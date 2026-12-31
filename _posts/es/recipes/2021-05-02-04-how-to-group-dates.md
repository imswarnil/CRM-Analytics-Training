---
title: Agrupa fechas en Last Year y Last 30 Days
nav: Agrupa fechas
description: Usa rangos de fecha relativos en una receta para etiquetar filas como Last Year o Last 30 Days y que el dashboard solo necesite un botón. Evita cruces.
lang: es
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/es/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: Un botón para rangos de fecha
- at: 686
  label: Rangos absolutos o relativos
- at: 699
  label: Etiqueta el año pasado
- at: 749
  label: Los rangos no deben cruzarse
- at: 799
  label: De 60 a 30 días atrás, últimos 30 días
- at: 876
  label: Otras fechas y nulos
questions:
- q: "¿Cuál es la diferencia entre un bucket de fecha absoluto y uno relativo?"
  a: Uno absoluto tiene fechas de inicio y fin fijas. Uno relativo se cuenta desde el día en que corre la receta, así que avanza solo.
- q: Un campo con rangos de fecha relativos estaba bien la semana pasada y hoy está mal. ¿Por qué?
  a: Las etiquetas se escriben cuando corre la receta. Si dejó de correr, "Last 30 days" todavía significa los 30 días antes de la última ejecución.
links:
- title: 'Salesforce Blogger: las fechas en las recetas sin misterio'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
A los usuarios les gusta un botón para rangos de fecha. Etiqueta cada fila en la receta, y el botón solo tendrá que listar los valores de un campo.

Selecciona la fecha de cierre, haz clic en **Bucket** y elige **Relative**. Define un inicio y un fin para cada rango:

| Etiqueta | Unidad | Desde | Hasta |
| --- | --- | --- | --- |
| Last year | Año | -1 | -1 |
| 60 to 30 days ago | Día | -60 | -30 |
| Last 30 days | Día | -29 | hoy |

Puedes mezclar años, trimestres y días en un campo. Los rangos no deben cruzarse, porque una fila solo puede tener una etiqueta. "Current year" y "Current quarter" no caben en el mismo campo. Haz dos campos para eso. A principios de enero, "Last 30 days" también llega al año pasado, así que pruébalo también.

Da una etiqueta también a las demás fechas y a los nulos. Programa la receta a diario o las etiquetas envejecen.
