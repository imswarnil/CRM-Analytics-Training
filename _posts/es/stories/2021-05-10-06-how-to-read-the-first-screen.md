---
title: Lee la primera pantalla de un modelo de Einstein Discovery
nav: Primeros resultados
description: 'Qué significan los primeros resultados: filas, promedio, correlación de cada columna y un gráfico de ciudades con una pista sobre ventas que pierdes.'
lang: es
section: stories
number: 6
slug: how-to-read-the-first-screen
icon: book-open
permalink: "/es/stories/how-to-read-the-first-screen/"
video: bUjPTIyI0cA
start: 8.9
end: 343.0
moments:
- at: 8
  label: Meta, filas y promedio
- at: 41
  label: Qué dice el número de correlación
- at: 117
  label: Cada ejecución es una versión
- at: 143
  label: Ciudades, ordenadas por filas
- at: 195
  label: Encima, debajo o cerca del promedio
- at: 256
  label: '"Worsened by": una pista a seguir'
questions:
- q: Una columna tiene alta correlación con el resultado. ¿Qué puedes concluir?
  a: Que conocer la columna te ayuda a estimar el resultado. No dice que la columna lo cause.
- q: ¿Qué significa "may have been worsened by" junto a un buen resultado?
  a: El grupo ya va bien, pero un factor baja su promedio. Si ese factor se puede cambiar, el grupo podría ir aún mejor.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
La parte superior de la página repite lo básico: la meta, la cantidad de filas y la cantidad diaria promedio. Revísalos primero. Un conteo de filas equivocado significa un dataset equivocado.

Abajo hay una lista de las columnas de entrada con su correlación. Léela como un juego de adivinanzas. Si alguien te dice solo la ciudad, puedes adivinar bastante bien las ventas. El mes ayuda un poco. El artículo y el descuento casi nada.

El primer gráfico muestra la columna más fuerte, la ciudad. Las barras se ordenan por cantidad de filas, no por altura. Las barras de color difieren claramente del promedio general. Las grises, como New York, están cerca de él.

El texto junto al gráfico es más útil que las barras. San Francisco vende unas 464 más que el promedio, pero el texto dice que las filas sin descuento lo bajan. Boston tiene una nota parecida sobre el correo.

Así que las mejores ciudades aún podrían vender más. Eso suele ser noticia para el equipo.
