---
title: Acción de dashboard que lista varios registros
description: Haz clic en una cuenta y elige una de sus oportunidades. Los display fields distinguen los registros. Guarda, recarga el dashboard y prueba ambos casos.
lang: es
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: Elige entre varios
icon: list
permalink: "/es/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: De una cuenta a sus oportunidades
- at: 312
  label: Misma regla del ID, más campos visibles
- at: 341
  label: Guarda y recarga
- at: 356
  label: Prueba el menú de la oportunidad
- at: 402
  label: Una coincidencia o muchas
questions:
- q: "¿Para qué sirven los display fields en una acción?"
  a: Cuando un valor coincide con varios registros, el usuario ve una lista para elegir. Los display fields son las columnas de esa lista, así que escoge los que distingan los registros, como nombre y propietario.
- q: Guardaste una acción, pero el dashboard no muestra ningún menú. ¿Qué pruebas?
  a: Recarga el dashboard, porque todavía tiene la configuración vieja del dataset. Luego comprueba que el widget use ese dataset y ese campo, y que estés en el modo de vista.
---
Una acción no tiene que abrir el registro en el que se hizo clic. Aquí un clic en el nombre de una cuenta lleva a las **oportunidades** de esa cuenta.

1. En **Configure Actions**, agrega el campo Account Name.
2. Elige Opportunity como objeto y Opportunity ID como ID del registro. El ID siempre pertenece al objeto que quieres abrir, no al campo en el que se hizo clic.
3. Agrega tres display fields: nombre de la cuenta, nombre de la oportunidad y propietario.
4. Permite abrir el registro y las acciones rápidas, y guarda.
5. Cierra el dataset y recarga el dashboard, o no verás el cambio.

Ahora prueba los dos casos. Una cuenta con una sola oportunidad la abre directo, sin lista. Una cuenta con dos muestra una ventana pequeña con tus display fields, y el usuario elige una.

Si ahí solo muestras el nombre de la cuenta, todas las líneas se ven iguales y nadie puede elegir.

El mismo menú ejecuta acciones rápidas, como crear un caso.
