---
title: "¿Necesitas un binding? Tres opciones"
description: Faceting, fuentes de datos conectadas y ajustes de faceting resuelven casi todo con clics. Mira qué casos todavía piden un binding en el JSON.
lang: es
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: Cuándo necesitarlo
icon: git-compare
permalink: "/es/bindings/when-do-you-need-a-binding/"
video: vVw8j_tw7KQ
start: 769.0
end: 989.9
moments:
- at: 769
  label: Tres formas de conectar widgets
- at: 800
  label: Conecta dos datasets
- at: 852
  label: Una conexión por cada campo compartido
- at: 881
  label: Elige qué consultas escuchan
- at: 935
  label: Lo que queda para los bindings
questions:
- q: Un gráfico debe ignorar la selección de otro. ¿Necesitas un binding?
  a: No. Abre los ajustes de faceting de la consulta e incluye o excluye las consultas que quieras.
- q: Da dos ejemplos donde solo sirve un binding.
  a: Cambiar la agrupación o la medida de un gráfico con un toggle, y pasar los resultados de una consulta a una propiedad como la etiqueta de un gráfico.
- q: "¿Qué es una interaction en la documentación de Salesforce?"
  a: Es el nombre más nuevo de binding. Salesforce cambió la palabra en Spring '20, pero la mayoría aún dice binding.
links:
- title: 'Interacciones: limitaciones'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
Antes los bindings eran la respuesta a casi todo. Hoy revisa primero las herramientas más simples, porque son más fáciles de crear y de entregar a otros.

1. **Faceting.** Las consultas sobre el mismo dataset se filtran entre sí sin trabajo.
2. **Fuentes de datos conectadas.** Dos datasets que comparten un campo, como industria, se pueden vincular en el diseñador. Haz una conexión por cada campo en el que la gente hace clic.
3. **Ajustes de faceting de una consulta.** Elige all, include, exclude o none para decidir a qué otras consultas reacciona.

Lo que queda para un binding es un cambio en la consulta o el widget mismo: otra agrupación, otra medida, una etiqueta que siga la selección o un filtro que deba pasar de un dataset detallado a un nivel más alto.

Hazte una pregunta antes de empezar: ¿solo estoy filtrando o estoy cambiando el gráfico? Para filtrar, las tres primeras herramientas suelen bastar.

La documentación de Salesforce ahora llama "interactions" a los bindings. Las dos palabras significan lo mismo.
