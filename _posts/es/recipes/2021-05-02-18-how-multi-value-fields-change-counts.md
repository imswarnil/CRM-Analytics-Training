---
title: 'Campos multivalor en recetas: cómo cambian los conteos'
nav: Campos multivalor
description: Una lista de selección múltiple puede contar como un texto largo o como valores separados. Mira cómo difieren los números y qué no hace falta configurar.
lang: es
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/es/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: Dos usos de multivalor
- at: 471
  label: Tres registros con colores
- at: 498
  label: Contados como valores separados
- at: 511
  label: Contados como un solo texto
- at: 535
  label: La sincronización lo reconoce
questions:
- q: Tres registros tienen Black, Black;White y Black;White;Red. ¿Qué muestra un conteo por color en un campo multivalor?
  a: Black 3, White 2 y Red 1. La suma es seis aunque hay tres registros, porque cada registro cuenta una vez por cada valor que tiene.
- q: "¿Puedes usar un campo multivalor en una fórmula de receta?"
  a: Solo con las funciones multivalor, como size para contar los valores o array_join para convertirlos en texto. La mayoría de las otras transformaciones no admiten estos campos.
---
"Multivalor" significa dos cosas distintas en las recetas.

La primera es un **campo** que guarda varios valores, como una lista de selección múltiple. La segunda es un **lookup** que devuelve varias coincidencias. Esta parte trata del campo.

Toma tres productos: uno negro, uno negro y blanco, uno negro, blanco y rojo.

- Leído como campo multivalor, negro aparece tres veces, blanco dos y rojo una. CRM Analytics sabe que son colores separados.
- Leído como texto simple, obtienes tres grupos con un registro cada uno, porque cada combinación es su propio valor.

El primer resultado responde "¿cuántos productos vienen en negro?". El segundo casi nunca ayuda.

En una lista de selección múltiple de un objeto de Salesforce sincronizado, la sincronización debería reconocer el tipo y no tienes que configurar nada. En un dataflow puedes definirlo en el nodo digest.

Diles a tus usuarios que las barras de un gráfico así suman más que la cantidad de registros. Es correcto, pero al principio se ve mal.
