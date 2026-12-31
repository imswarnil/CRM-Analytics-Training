---
title: 'toArray: crea una medida o filtro dentro de un binding'
description: Usa toArray para juntar valores sueltos en una lista, como función y campo para una medida, o nombre de campo y valor para un filtro completo.
lang: es
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: Arma listas con toArray
icon: list-plus
permalink: "/es/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: Suma o conteo desde un toggle
- at: 1345
  label: Una medida de dos partes
- at: 1358
  label: Un filtro completo en un binding
- at: 1408
  label: Lee el resultado paso a paso
questions:
- q: "¿Qué hace toArray en un binding?"
  a: Convierte valores sueltos en una lista, y listas en una lista de listas. Lo necesitas cuando cell devuelve un valor pero la propiedad espera una lista.
- q: "¿Cómo se guarda una medida en una consulta compacta?"
  a: Como una lista pequeña con la función y el campo, por ejemplo sum y Amount. Todas las medidas juntas forman una lista de estas listas.
snippets:
- title: La función desde un toggle, el campo fijo
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: Qué devuelve toArray
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
En una consulta compacta, una medida es una lista pequeña con dos partes: la función y el campo. Un toggle puede darte solo la función, por ejemplo "sum" o "count". `toArray` pone al lado la parte que falta.

El dashboard de práctica usa el mismo truco para un filtro. El primer elemento es el nombre del campo, escrito como texto fijo. El segundo es el valor seleccionado, que también tiene que ser una lista, así que hay un `toArray` dentro del primero.

Para leer un binding así, empieza por los corchetes de más adentro:

1. ¿Qué devuelve `cell`?
2. ¿Cómo se ve la lista después del primer `toArray`?
3. ¿La forma final coincide con el JSON que reemplazas?

A menudo hay una forma más simple. Si los valores de la consulta propia ya contienen la función y el campo como par, basta un `cell` con `asObject`. Elige la versión que la siguiente persona pueda leer.
