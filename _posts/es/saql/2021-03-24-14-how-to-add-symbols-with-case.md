---
title: Agrega símbolos a una tabla con SAQL case
description: Usa una expresión case para poner flechas o emoji junto a los números de una tabla de valores, y coalesce para tratar vacíos antes de compararlos.
lang: es
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: Símbolos en una tabla
icon: smile
permalink: "/es/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: Una tabla más fácil de revisar
- at: 996
  label: coalesce y case
- at: 1020
  label: Créalo en una tabla de valores
- at: 1048
  label: La tabla terminada
questions:
- q: "¿En qué sentencia SAQL puedes usar case?"
  a: En foreach. No puedes usarlo en filter, group ni order. Primero crea el campo con case y luego usa ese campo en la siguiente sentencia.
- q: "¿Qué devuelve case cuando ninguna condición es verdadera y no hay else?"
  a: Null. Agrega un else, para que cada fila tenga un valor.
snippets:
- title: Una etiqueta de tamaño con un símbolo
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'Guía de SAQL: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
Una tabla larga de números es difícil de revisar. Un símbolo pequeño junto al número muestra al instante dónde mirar.

No necesitas imágenes. SAQL puede escribir cualquier carácter como texto, incluidas flechas y emoji:

1. Crea una consulta y cambia a una tabla de valores con los campos que necesitas.
2. Abre el modo SAQL.
3. Agrega un campo con `case`. Cada `when` prueba una condición y `then` da el símbolo.
4. Termina con `else` y `end`.
5. Ejecuta la consulta.

Los números vacíos requieren cuidado. Un null no se puede comparar, así que la fila cae en `else`. Si un monto vacío debe contar como cero, envuélvelo primero en `coalesce`.

Agrega una palabra al símbolo, como "High" o "Low". El color solo no ayuda a quienes no distinguen rojo de verde, y el texto también funciona en un archivo exportado.

Para colores simples por umbral, el formato condicional del widget es más rápido y no necesita SAQL.
