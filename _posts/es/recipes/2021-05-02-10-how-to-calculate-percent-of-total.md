---
title: Porcentaje del total de la cuenta con un nodo Aggregate
nav: Porcentaje del total
description: Suma oportunidades por cuenta con un nodo Aggregate, lleva el total a cada fila con un lookup y calcula la parte de cada venta en su cuenta.
lang: es
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/es/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: El total que quieres en cada fila
- at: 213
  label: Agrega el monto por cuenta
- at: 251
  label: Carga el dataset una segunda vez
- at: 289
  label: Trae el total con un lookup
- at: 369
  label: Calcula el porcentaje
- at: 496
  label: Otros usos de los datos agregados
questions:
- q: "¿Por qué es seguro un lookup después de un nodo Aggregate?"
  a: El agregado tiene exactamente una fila por grupo. El lookup encuentra una coincidencia, así que no se pierden ni se repiten filas.
- q: "¿Cuándo darías a un dashboard un dataset agregado?"
  a: Cuando los usuarios pueden ver el total de un equipo, pero no las ventas detrás, o cuando no se necesitan los detalles y menos filas hacen más rápidas las consultas.
---
Una cuenta tiene tres ventas de 50, 100 y 50. Junto a cada venta quieres el total de la cuenta, 200, para mostrar 25, 50 y 25 por ciento.

1. Carga el dataset de oportunidades y agrega un nodo **Aggregate**. Suma el monto y agrupa las filas por ID de cuenta.
2. Carga el mismo dataset otra vez como segunda entrada. Esta conserva todas las ventas.
3. Únelos con las ventas a la izquierda. Usa un lookup por ID de cuenta y un prefijo para el total.
4. Agrega una fórmula: monto dividido entre el total, por 100.
5. Agrega un nodo de salida y ejecuta la receta.

Agrupa por el ID y no por el nombre. Dos cuentas llamadas "Acme" compartirían un total.

Renombra el total en cuanto puedas. "Sum of Amount" no dice nada del nivel al que pertenece.

El total de la cuenta ahora se repite en cada venta, así que sumar esa columna da muchísimo de más. Ocúltalo del dataset si solo se necesita el porcentaje.
