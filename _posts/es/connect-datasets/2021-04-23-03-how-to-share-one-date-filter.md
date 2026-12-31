---
title: Un solo filtro de fecha para dos datasets
description: Un widget de fecha filtra solo su dataset. Conecta el campo de fecha de ambos datasets y comprueba que los números cambien al elegir un trimestre.
lang: es
section: connect-datasets
number: 3
slug: how-to-share-one-date-filter
nav: Conecta la fecha
icon: calendar-range
permalink: "/es/connect-datasets/how-to-share-one-date-filter/"
video: ohWr_sTvH3c
start: 365.1
end: 522.0
moments:
- at: 365
  label: Decide qué dataset manda
- at: 392
  label: Agrega un widget de fecha de cierre
- at: 438
  label: El segundo dataset ignora la fecha
- at: 466
  label: Conecta los dos campos de fecha
- at: 486
  label: Prueba con el trimestre actual
questions:
- q: "¿Por qué debes probar un filtro de fecha en cada gráfico?"
  a: Un gráfico de un dataset no conectado mantiene sus números viejos y no avisa. El usuario compara un trimestre con todo el historial sin saberlo.
- q: Dos datasets tienen campos de fecha distintos, como fecha de cierre y de creación. ¿Debes conectarlos?
  a: Solo si el negocio acepta que significan lo mismo en este dashboard. Técnicamente funciona, pero los gráficos cuentan hechos distintos en el mismo período.
---
Empieza por decidir qué dataset manda. Este dashboard trata de oportunidades, y el gráfico de productos solo agrega detalle. Así que los filtros se crean sobre el dataset de oportunidades y se pasan a los productos.

1. Arrastra un widget de fecha. Elige el dataset de oportunidades, no el de productos, y el campo de fecha de cierre.
2. En el modo de vista, escoge un período y mira un número del gráfico de productos. En el ejemplo sigue en 353, así que la fecha no le llega.
3. Vuelve al modo de edición y abre **Connect Data Sources**.
4. Crea una conexión para la fecha de cierre: el campo de fecha del primer dataset y luego el del segundo.
5. Guarda y prueba con el trimestre actual. El número baja a 51.

Las fechas son lo que más problemas causa, porque el error cuesta verlo. El gráfico de productos sigue viéndose bien, pero muestra todos los años junto a un solo trimestre de oportunidades. Anota un número antes de filtrar y comprueba que cambie.
