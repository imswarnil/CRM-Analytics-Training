---
title: Lleva los números y conteos de casos a las cuentas
nav: Casos en las cuentas
description: Agrega un contador de 1 a cada caso y usa Lookup Multiple Values. Cada cuenta conserva una fila y recibe su lista de casos y el total.
lang: es
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/es/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: Casos a nivel de cuenta
- at: 586
  label: Por qué un join repite cuentas
- at: 640
  label: Agrega un contador a cada caso
- at: 682
  label: Conecta casos con cuentas
- at: 711
  label: Elige Lookup Multiple Values
- at: 725
  label: Quita los campos que no necesitas
questions:
- q: "¿Dónde defines un lookup de varios valores en una receta?"
  a: En el nodo Join. Elige el tipo Lookup y luego selecciona Lookup Multiple Values.
- q: Solo necesitas la cantidad de casos por cuenta. ¿Un lookup de varios valores es la mejor forma?
  a: No. Agrega los casos por cuenta y trae el conteo con un lookup, que es más ligero. Usa varios valores cuando además necesites la lista, por ejemplo para filtrar cuentas por caso.
snippets:
- title: 'Case Counter (tipo de salida: número)'
  lang: text
  code: '1

    '
---
Quieres una fila por cuenta y, en esa fila, sus casos. Un join da dos filas para una cuenta con dos casos. Un lookup simple conserva una fila, pero trae un caso. Un lookup de varios valores conserva la fila y trae ambos.

1. Carga cuentas y casos.
2. En los casos, agrega una fórmula que devuelva 1 en cada fila. Llámala "Case Counter". Es un número de un dígito.
3. Quita todos los campos de caso que no necesitas. Conserva el ID de cuenta, el número de caso y el contador.
4. Une los casos a las cuentas, con las cuentas a la izquierda. Elige **Lookup** y relaciona por ID de cuenta.
5. Selecciona **Lookup Multiple Values** y pon el prefijo "Cases".
6. Agrega un nodo de salida, guarda y ejecuta.

El contador está ahí porque este lookup suma los números. Cinco casos con un 1 dan 5.

El paso 3 es el que la gente se salta. Este lookup es pesado, y cada campo de más lo hace más lento.
