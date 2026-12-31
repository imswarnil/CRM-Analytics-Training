---
title: Etiqueta un cambio como subida o bajada en una receta
nav: Subió o bajó
description: Compara un valor con la fila anterior, etiqueta el cambio como Up, Down o No change y trata la primera fila, que no tiene con qué compararse.
lang: es
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/es/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: Diferencia con la fila anterior
- at: 966
  label: Un case para subida o bajada
- at: 1019
  label: Corrige el error en el nombre del campo
- at: 1032
  label: Los nulos reciben la etiqueta equivocada
- at: 1044
  label: Comprueba primero si es null
- at: 1081
  label: Agrega la salida y ejecuta
questions:
- q: "¿Por qué la prueba de null debe ir primero en una sentencia case?"
  a: Gana la primera condición verdadera, y una comparación con null nunca lo es. Sin esa prueba, esas filas caen en else y reciben una etiqueta incorrecta.
- q: "¿Cómo encuentras las oportunidades cuyo monto bajó desde el último snapshot?"
  a: Compara cada monto con lag del monto, particionado por oportunidad y ordenado por fecha. Guarda el resultado como campo y filtra por él.
snippets:
- title: Etiqueta el cambio (Multiple row formula activado)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
Una vez que puedes leer la fila anterior, puedes decir qué pasó: ¿subió o bajó el monto?

Usa otra vez una **Multiple row formula**, con la misma partición y orden. Escribe un `case` con estas pruebas, en este orden:

1. No hay fila anterior: "N/A".
2. El monto actual es mayor: "Up".
3. El monto actual es menor: "Down".
4. Cualquier otra cosa: "No change".

La prueba de null debe ir primero. El video la omite al principio, y la primera fila de cada venta recibe una etiqueta aunque no hay nada que comparar.

Cuida también la dirección. La fórmula en pantalla toma el monto anterior menos el actual. Si eso es menor que cero, el monto **subió**, pero el video lo etiqueta como bajada. Comparar los dos valores directamente, como en el ejemplo de código, es más difícil de equivocar.

Aquí los nombres de campo en las fórmulas distinguen mayúsculas, así que "amount" en lugar de "Amount" dio un error. Elige el nombre en la lista.

Revisa tres filas a mano antes de ejecutar.
