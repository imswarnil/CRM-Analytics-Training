---
title: Ordena por el orden de las etapas con case
description: Dale un número a cada etapa de venta con una sentencia case en una tabla comparativa, ordena por esa columna y ocúltala. El gráfico sigue tu proceso.
lang: es
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: Orden propio
icon: arrow-down-narrow-wide
permalink: "/es/compare-tables/how-to-sort-in-your-own-order/"
video: N9PnO2TVC1o
start: 500.7
end: 858.1
moments:
- at: 500
  label: El problema con el orden de las etapas
- at: 531
  label: Agrupa por etapa y clona el conteo
- at: 595
  label: Cómo se escribe una sentencia case
- at: 634
  label: Dale un número a cada etapa
- at: 702
  label: Comillas para campos y valores
- at: 727
  label: Ordena por la columna nueva y ocúltala
- at: 789
  label: "¿Receta, SAQL o tabla comparativa?"
questions:
- q: "¿Cómo ordenas un gráfico por etapa de venta y no por nombre o monto?"
  a: Crea una columna numérica de orden, con una sentencia case en una tabla comparativa o en la receta. Ordena por ella y luego ocúltala.
- q: "¿Cuándo conviene crear el orden en la receta?"
  a: Cuando más de un dashboard lo necesita. Mantienes la lista en un solo lugar y una etapa nueva se agrega una vez. La tabla comparativa está bien para un solo gráfico.
- q: En SAQL, ¿cuál es la diferencia entre comillas simples y dobles?
  a: Las comillas simples van alrededor de los nombres de campo y las dobles alrededor de los valores de texto. Los números no llevan comillas.
snippets:
- title: Columna de orden oculta
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then 1
      when 'StageName' == "Perception Analysis" then 2
      when 'StageName' == "Closed Won" then 3
      when 'StageName' == "Closed Lost" then 4
      else 5
    end
---
Un gráfico puede ordenar por su medida o por el alfabeto. Las etapas de venta no necesitan ninguno de los dos: deben seguir el proceso de ventas. Si el orden no se preparó en la receta, una columna oculta en una tabla comparativa lo resuelve.

1. Crea una consulta agrupada por etapa, con el conteo de filas.
2. Quita cualquier ordenamiento, cambia a **Compare Table** y clona el conteo.
3. Edita el clon y llámalo Hidden Order.
4. Escribe una sentencia `case` que dé un número a cada etapa.
5. Aplica y ordena esta columna de forma ascendente.
6. Oculta la columna y vuelve al gráfico de barras. El orden se mantiene.

Pon los nombres de campo entre comillas simples y los valores de texto entre comillas dobles. Todo `case` se cierra con `end`.

Una etapa que olvides cae en `else`, así que todas las etapas olvidadas reciben el mismo número y aparecen sin un orden claro. Si varios dashboards necesitan este orden, créalo en la receta.
