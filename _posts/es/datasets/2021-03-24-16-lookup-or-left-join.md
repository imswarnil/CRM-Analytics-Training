---
title: 'Lookup o left join: ¿cuál usar?'
nav: Lookup o left join
description: Un lookup nunca agrega filas; un left join sí puede. Aprende cuándo dan el mismo resultado y qué pasa si intercambias el lado izquierdo y el derecho.
lang: es
section: datasets
number: 16
slug: lookup-or-left-join
icon: git-compare
permalink: "/es/datasets/lookup-or-left-join/"
video: y75FIZalPHU
start: 1370.5
end: 1628.9
moments:
- at: 1370
  label: Lookup de oportunidades a casos
- at: 1402
  label: Falta el segundo caso
- at: 1468
  label: Cuándo un left join da lo mismo
- at: 1542
  label: Intercambia los dos lados
- at: 1608
  label: Conoce tu izquierda y tu derecha
questions:
- q: "¿Cuál es la diferencia entre un lookup y un left join en una receta?"
  a: Los dos conservan todas las filas de la izquierda. Un lookup agrega como máximo una coincidencia a cada fila, así que el conteo no cambia. Un left join devuelve todas y puede repetir filas.
- q: "¿Cuándo dan el mismo resultado un lookup y un left join?"
  a: Cuando la clave es única en el lado derecho. Por ejemplo, cada oportunidad tiene una cuenta, así que ambos devuelven una fila por oportunidad.
- q: "¿Cómo compruebas que una unión no repitió filas?"
  a: Compara el conteo de filas antes y después, o compara el conteo de filas con el conteo único del ID en el dataset nuevo.
---
Tanto un lookup como un left join conservan cada fila de la izquierda. Difieren cuando el lado derecho tiene más de una coincidencia.

Un **lookup** de oportunidades a casos devuelve cuatro filas para cuatro oportunidades. Cada una recibe como máximo un caso. El segundo caso de la cuenta queda fuera, y no debes contar con que se elija uno en particular. Tus montos están bien, pero tus casos están incompletos.

Un **left join** devuelve todos los casos y repite oportunidades para hacerles sitio.

Si el lado derecho tiene una coincidencia por clave, los dos coinciden. De oportunidad a cuenta es así. Dale la vuelta, con la cuenta a la izquierda, y un left join repite cada cuenta que tiene varias oportunidades. Entonces contar cuentas da de más.

Para agregar campos del padre, elige el lookup. Si la clave del padre no es tan única como pensabas, el lookup igual protege tu conteo de filas, y el left join no.

Antes de cualquier unión, di qué significa una fila en cada lado.
