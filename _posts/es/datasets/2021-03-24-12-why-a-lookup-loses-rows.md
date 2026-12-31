---
title: Por qué un lookup pierde filas
nav: Lookup al revés
description: Un lookup devuelve una sola coincidencia. Mira por qué ir de cuentas a oportunidades pierde registros y qué otras opciones los traen todos.
lang: es
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/es/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: Cuentas que necesitan oportunidades
- at: 473
  label: El resultado que esperarías
- at: 517
  label: Lo que devuelve el lookup
- at: 570
  label: La regla a seguir
- at: 615
  label: Otras formas de resolverlo
questions:
- q: Haces un lookup de Account a Opportunity y el monto total sale muy bajo. ¿Por qué?
  a: El lookup trae una oportunidad por cuenta y deja fuera las demás. Empieza en Opportunity, o agrupa las oportunidades por cuenta antes de unirlas.
- q: "¿Cómo puedes mostrar el monto total de oportunidades en un dataset de cuentas?"
  a: En una receta, agrega primero las oportunidades por AccountId. El resultado tiene una fila por cuenta, así que un lookup desde Account encuentra exactamente una.
---
Supón que tienes una lista de cuentas y alguien quiere sus oportunidades al lado. Un lookup de cuenta a oportunidad parece correcto y corre sin error. El resultado está mal.

Un lookup devuelve un solo registro que coincide. Una cuenta con una oportunidad está bien. Una con tres recibe una, y las otras dos desaparecen sin aviso. Una sin ninguna se queda en la lista con campos vacíos.

Así que sigue esta regla: haz el lookup del objeto detallado hacia su padre. De oportunidad a cuenta funciona, porque hay una sola cuenta que hallar. De cuenta a oportunidad no.

Si de verdad necesitas la otra dirección, tienes opciones:

- Agrega las oportunidades por cuenta y luego haz el lookup de los totales.
- Usa un lookup de varios valores cuando necesites una lista de valores.
- Mantén dos datasets y conéctalos en el dashboard, o mézclalos en una consulta SAQL.

Compara el total antes y después de un lookup. Esa sola revisión atrapa este error.
