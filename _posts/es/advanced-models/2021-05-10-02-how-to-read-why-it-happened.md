---
title: Lee un gráfico "Why it happened" en Einstein Discovery
nav: Lee un gráfico why
description: 'Mira por qué una región gana más ventas: lee el primer insight, sigue la cascada desde el promedio y no des demasiado peso a una barra combinada.'
lang: es
section: advanced-models
number: 2
slug: how-to-read-why-it-happened
icon: scan-search
permalink: "/es/advanced-models/how-to-read-why-it-happened/"
video: OIrIw3kVJ9c
start: 186.4
end: 325.4
moments:
- at: 186
  label: 'El primer insight: la región'
- at: 207
  label: Qué significan las barras grises
- at: 243
  label: Pregunta por qué a Germany le va bien
- at: 270
  label: Germany y un competidor
- at: 313
  label: La barra con 60 términos pequeños
questions:
- q: "¿Cómo se lee un gráfico de cascada en Einstein Discovery?"
  a: Empieza en el promedio general y termina en el promedio del grupo que elegiste. Cada barra intermedia muestra cuánto suma o resta un factor o un par de factores.
- q: El primer insight explica solo 2.1% de la variación. ¿La historia no sirve?
  a: No. Las decisiones de las personas dependen de muchos factores pequeños, así que una columna rara vez explica mucho. Mira la calidad del modelo completo antes de juzgarlo.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Cuando la historia está lista, el primer gráfico muestra la columna que más explica. Aquí es la región, con 2.1%.

Las barras están ordenadas por cantidad de filas, así que el lado izquierdo es donde está la mayor parte de tu negocio. Germany es a la vez la región más grande y una de las mejores. France está bajo el promedio pero en gris, lo que significa que la diferencia podría ser casualidad.

Selecciona Germany y pregunta **why it happened**. La cascada empieza en el promedio general y termina en el de Germany. En medio puedes ver:

- el efecto de Germany sola, más o menos +2 puntos
- Germany junto con el competidor Ecosoft: se cruza con él más seguido y gana más seguido
- Germany junto con el producto Call Center, también positivo

Una barra se ve grande, pero contiene 60 términos pequeños sumados. Ninguno importa mucho por sí solo, así que no construyas un mensaje sobre ella.

El resultado útil es una persona a quien llamar. Si otras regiones pierden contra Ecosoft, pregunta al equipo alemán qué hace.
