---
title: Inner join y filas duplicadas en una receta
nav: Duplicados con inner join
description: Dos oportunidades y dos casos de la misma cuenta dan cuatro filas. Sigue un ejemplo pequeño que muestra cómo un inner join repite registros.
lang: es
section: datasets
number: 14
slug: how-an-inner-join-works
icon: circle-dot
permalink: "/es/datasets/how-an-inner-join-works/"
video: y75FIZalPHU
start: 868.4
end: 1202.5
moments:
- at: 868
  label: Tres tablas pequeñas de ejemplo
- at: 934
  label: Cuentas y casos
- at: 1006
  label: Inner join de oportunidades y casos
- at: 1061
  label: Dos por dos son cuatro
- at: 1131
  label: Se pierde la fila única
questions:
- q: "¿Qué devuelve un inner join?"
  a: Solo las filas cuya clave existe en ambos lados, con una fila de resultado por cada par que coincide. Las filas sin coincidencia en cualquiera de los lados se descartan.
- q: Una cuenta tiene 3 oportunidades y 4 casos. ¿Cuántas filas da para ella un inner join por AccountId?
  a: Doce, porque cada oportunidad se empareja con cada caso. El monto de cada oportunidad se cuenta entonces cuatro veces en una suma.
---
Las tablas pequeñas hacen fáciles de seguir las uniones. Toma cuatro oportunidades: dos de la cuenta 1, una de la cuenta 2 y una sin cuenta. Toma tres casos: dos de la cuenta 1 y uno de la cuenta 3.

Ahora haz un inner join de oportunidades con casos por la cuenta. Solo la cuenta 1 está en ambos lados, así que solo sobreviven sus registros. Pero el resultado tiene cuatro filas, no dos:

- oportunidad 1 con caso 1
- oportunidad 1 con caso 2
- oportunidad 2 con caso 1
- oportunidad 2 con caso 2

Cada oportunidad aparece dos veces y cada caso también. Suma el monto y obtienes el doble del valor real. Cuenta las filas y no obtienes ni la cantidad de oportunidades ni la de casos.

La unión hizo lo que debía. Crea una fila por cada par que coincide, y la cuenta no es única en ningún lado.

Antes de unir, pregúntate si la clave se repite en ambos lados. Si es así, espera filas multiplicadas.
