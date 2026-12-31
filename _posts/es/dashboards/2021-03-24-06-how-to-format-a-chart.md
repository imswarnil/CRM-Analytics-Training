---
title: 'Da formato a un gráfico: tema, títulos y línea de referencia'
nav: Tema y línea de meta
description: 'Haz fácil de leer un gráfico de barras: combina tema y fondo, quita títulos y leyendas innecesarios y agrega una línea roja para la meta.'
lang: es
section: dashboards
number: 6
slug: how-to-format-a-chart
icon: paintbrush
permalink: "/es/dashboards/how-to-format-a-chart/"
video: pBkGxhKw5p4
start: 1006.3
end: 1150.2
moments:
- at: 1006
  label: Ponle un título al gráfico
- at: 1025
  label: Quita el título del eje y la leyenda
- at: 1053
  label: Tema y fondo van juntos
- at: 1097
  label: Agrega una línea de referencia
- at: 1129
  label: Renombra la medida en el eje
questions:
- q: "¿Cómo muestras una meta de ventas en un gráfico de barras?"
  a: Agrega una línea de referencia en el eje de la medida, con un valor, una etiqueta y un color. Un binding puede hacer que el valor cambie con una selección.
- q: Pusiste un fondo oscuro y las etiquetas desaparecieron. ¿Qué pasó?
  a: El gráfico todavía usa un tema claro, así que su texto es oscuro. Elige el tema oscuro o un fondo claro.
links:
- title: 'Trailhead: haz interactivos los widgets del dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Un gráfico nuevo muestra más de lo que la gente necesita. Límpialo en las propiedades del widget.

- **Título.** Escribe qué muestra el gráfico, por ejemplo "Amount by opportunity".
- **Título del eje Y.** Ocúltalo cuando el título del gráfico ya lo dice.
- **Leyenda.** Ocúltala cuando hay una sola medida.
- **Etiqueta de la medida.** Cambia "Sum of Amount" en el eje por una palabra que usen tus usuarios, como "Opportunity amount".

**Tema y fondo** son dos ajustes que van juntos. El fondo es el color detrás del widget. El tema define el color del texto y de las barras. Si pones oscuro el fondo y dejas un tema claro, las etiquetas casi no se pueden leer. Cambia los dos.

**Una línea de referencia** convierte una lista de barras en una respuesta. En los ajustes del eje X agrega una en 5 millones, llámala "Goal" y ponla en rojo. Todos ven al instante qué ventas la superan.

Recuerda que la línea es un número fijo. Cuando cambie la meta, alguien tiene que actualizarla.
