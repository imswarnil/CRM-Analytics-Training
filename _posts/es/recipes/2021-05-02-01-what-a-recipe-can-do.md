---
title: Qué puede hacer una receta
nav: Qué hace una receta
description: Una receta lee objetos sincronizados y datasets, los une y limpia, agrega campos y escribe un dataset. Mira sus tareas antes de crear una.
lang: es
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: "/es/recipes/what-a-recipe-can-do/"
video: RwAjt3m4uBU
start: 19.2
end: 139.7
moments:
- at: 19
  label: Dónde están las recetas en la capa de datos
- at: 45
  label: Fuentes que pueden alimentar una receta
- at: 72
  label: Receta o dataset builder
- at: 99
  label: La lista de tareas de una receta
questions:
- q: "¿Por qué preparar los datos en una receta y no en cada dashboard?"
  a: El trabajo se hace una vez, al correr la receta. Luego cada dashboard usa el mismo campo con la misma definición, y las consultas tienen menos que calcular.
- q: "¿Elegirías una receta o un dataflow para un trabajo nuevo?"
  a: Una receta. Salesforce recomienda las recetas para trabajo nuevo, y tienen tipos de unión y transformaciones de machine learning que los dataflows no tienen.
links:
- title: 'Trailhead: prepara tus datos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Una receta está entre tus datos crudos y tus dashboards. Lee datos que ya están en CRM Analytics, los cambia y guarda el resultado.

La entrada puede ser un objeto de Salesforce sincronizado, una tabla sincronizada de otro sistema o un dataset que ya existe. La salida suele ser un dataset que dashboards, lentes y Einstein Discovery pueden leer.

Estas son las tareas que se ven en las partes siguientes:

- Unir o hacer lookup de datos de dos fuentes.
- Agregar campos calculados, rangos de fechas y etiquetas.
- Agrupar filas y devolver el total a cada fila.
- Comparar una fila con la anterior.
- Guardar un historial con fecha de tus datos.
- Aplanar una jerarquía para la seguridad a nivel de fila.
- Buscar varios valores a la vez.
- Puntuar filas con una predicción.

Parte de esto podrías hacerlo en un dashboard. Usa la receta cuando varios dashboards necesiten el resultado. Así la regla vive en un solo lugar, y un cambio llega a todos los gráficos después de la siguiente ejecución.
