---
title: "¿Qué es una tabla comparativa (compare table)?"
description: Una tabla comparativa te deja crear medidas nuevas en el dashboard, como fórmulas en Excel. Cambia a ese modo, clona una columna y filtra solo una.
lang: es
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: Crea una tabla
icon: columns-3
permalink: "/es/compare-tables/what-is-a-compare-table/"
video: N9PnO2TVC1o
start: 4.1
end: 159.6
moments:
- at: 4
  label: Para qué sirve
- at: 41
  label: 'Ejemplo: cambio de un mes a otro'
- at: 69
  label: Empieza con el monto por mes
- at: 96
  label: Cambia al modo de tabla comparativa
- at: 121
  label: Clona una columna o filtra solo una
questions:
- q: "¿Cuándo usas una tabla comparativa en lugar de una receta?"
  a: Úsala cuando el resultado depende de la agrupación o de lo que el usuario selecciona, como una proporción o un cambio por mes. Los valores por fila que muchos dashboards necesitan van en la receta.
- q: "¿Cómo muestras las ventas de este año y del año pasado lado a lado?"
  a: En una tabla comparativa, clona la columna de monto. Luego agrega un filtro de columna de este año a la primera y del año pasado a la segunda, y réstalas en una tercera columna.
---
A veces un dashboard necesita un número que no está en el dataset, y no puedes cambiar los datos. Una **tabla comparativa** te permite calcularlo en la consulta, parecido a una fórmula en una hoja de cálculo.

El ejemplo es el cambio en los montos cerrados de un mes a otro. Empieza por lo simple:

1. Crea una consulta sobre el dataset.
2. Elige la suma del monto como medida.
3. Agrupa por fecha de cierre, año y mes.

El menú normal de medidas solo ofrece sumas, promedios y otras funciones básicas. Abre el modo de tabla y elige **Compare Table**. Ahora el menú de cada columna tiene más opciones.

Dos de ellas son las más importantes. **Clone** copia la columna, así que puedes cambiar la copia y conservar la original. **Add a filter** limita solo esa columna, así que este año y el año pasado pueden estar uno junto al otro en la misma tabla.

Primero clona y después edita el clon. Si editas la única columna que tienes, pierdes el número con el que querías comparar.
