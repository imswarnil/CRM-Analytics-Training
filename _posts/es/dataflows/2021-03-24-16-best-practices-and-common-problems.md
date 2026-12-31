---
title: Buenas prácticas y problemas comunes de dataflows
description: Cómo manejar distintos niveles de detalle, llenar fechas faltantes con un dataset calendario y decidir qué va en el dataflow y no en el dashboard.
lang: es
section: dataflows
number: 16
slug: best-practices-and-common-problems
nav: Buenas prácticas
icon: badge-check
permalink: "/es/dataflows/best-practices-and-common-problems/"
video: RMf50gmKnng
start: 1561.4
end: 1738.2
moments:
- at: 1561
  label: Datos con distintos niveles de detalle
- at: 1600
  label: Llena las fechas faltantes con un calendario
- at: 1640
  label: Elige el nodo correcto
- at: 1670
  label: Combina los datos antes del dashboard
- at: 1700
  label: Agrega campos compartidos a cada dataset
- at: 1710
  label: Dónde leer más
questions:
- q: Las cuotas son mensuales y las oportunidades son ventas sueltas. ¿Cómo las combinas?
  a: Lleva primero ambas al mismo nivel, por ejemplo suma las oportunidades por propietario y mes. Unirlas directo repite la cuota en cada venta e infla el total.
- q: Un gráfico de líneas se salta los meses sin ventas. ¿Cómo lo arreglas?
  a: Usa fill() en SAQL para agregar las fechas que faltan, o mantén un dataset calendario con todas las fechas y une tus datos a él.
- q: "¿Por qué agregar campos como región y propietario a cada dataset?"
  a: Las conexiones de datos necesitan un campo que exista en ambos datasets. Con campos compartidos, un filtro funciona en todos los gráficos sin un binding.
links:
- title: 'Trailhead: estudia la capa de datos'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Distintos niveles de detalle.** Las metas son por mes, las ventas por venta. Si las unes directo, la meta se repite en cada venta. Lleva primero ambas al mismo nivel. Las recetas tienen un paso de agregación que lo hace más fácil que en un dataflow.

**Fechas faltantes.** Un mes sin ventas no existe en los datos, así que un gráfico lo salta. Una solución es un archivo CSV con todas las fechas de los años pasados y futuros. Úsalo como origen izquierdo y une tus datos a él. SAQL también tiene una función `fill` que lo hace en el gráfico.

Tres buenos hábitos:

1. Combina los datos antes del dashboard. Así necesita menos SAQL.
2. Crea los campos en el dataflow o la receta, para que todos los gráficos usen la misma regla.
3. Pon los mismos campos de lookup, como región y propietario, en todos tus datasets. Así puedes conectarlos en un dashboard con pocos clics.

Ten cerca la guía oficial de integración de datos. Enumera cada nodo y cada ajuste.
