---
title: Por qué los datos de entrenamiento van con su propio horario
nav: Datos de entrenamiento
description: Los datos de entrenamiento cambian poco, así que no los rehagas a diario. Créalos en un dataflow aparte y revisa filas, promedios y equilibrio.
lang: es
section: deploy-predictions
number: 4
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: "/es/deploy-predictions/why-training-data-needs-its-own-schedule/"
video: yS1hQtdjGr4
start: 580.2
end: 931.5
moments:
- at: 580
  label: Crea una app para el trabajo
- at: 607
  label: Lee el objeto Daily Sales
- at: 632
  label: Un trabajo aparte, una vez al mes
- at: 711
  label: Varios objetos en proyectos reales
- at: 777
  label: Revisa las filas y el promedio
- at: 839
  label: Ciudades buenas, mail-in débil
- at: 878
  label: Cuando sí y no están desequilibrados
questions:
- q: "¿Por qué mantener el trabajo de entrenamiento separado de los diarios?"
  a: Lee mucho historial que casi no cambia, así que correr a diario gasta tiempo y capacidad. Un trabajo aparte puede correr cada mes y no retrasa los dashboards.
- q: "¿Cómo compruebas rápido si un dataset de churn está equilibrado?"
  a: Agrupa en una lente las filas por el campo de churn y cuéntalas. Si el 95% está en un grupo, tenlo en cuenta y no juzgues el modelo solo por la exactitud.
---
Tus dashboards necesitan datos frescos cada día. Un modelo no. Si entrenas con un millón de registros viejos, un día más casi no cambia nada.

Por eso el dataset de entrenamiento tiene su propio dataflow, con su propio horario. En este ejemplo basta una vez al mes. El dataflow es muy pequeño: lee el objeto Daily Sales, elige los campos y registra el dataset en una app. Uno real uniría varios objetos, como oportunidades, cuentas y productos. En un proyecto nuevo puedes hacer lo mismo con una receta.

Luego abre el dataset y revisa:

- **Filas:** unas 30,000.
- **Cantidad promedio:** 335.
- **Diferencias:** Boston y San Francisco venden más. Los cupones venden bien pero son raros. Mail-in es común y vende poco.

Para un resultado de sí o no, cuenta además las dos respuestas. Con 95,000 clientes que se quedaron y 5,000 que se fueron, los datos están desequilibrados. El modelo ve pocos ejemplos del grupo que más te importa. Una lente lo muestra en segundos.
