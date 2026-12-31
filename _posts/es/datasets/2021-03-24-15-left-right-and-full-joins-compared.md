---
title: Left, right y full outer join comparados
nav: Left, right y full join
description: Mira qué registros quedan y cuáles se repiten en un left, un right y un full outer join, con las mismas cuatro oportunidades y tres casos cada vez.
lang: es
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/es/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: El left join conserva el lado izquierdo
- at: 1248
  label: Las coincidencias aún se repiten
- at: 1278
  label: El right join desde el otro lado
- at: 1310
  label: El full outer join conserva todo
- at: 1351
  label: Trabajo extra en tus gráficos
questions:
- q: "¿Cuál es la diferencia entre un left join y un full outer join?"
  a: Un left join conserva todas las filas de la izquierda y solo las que coinciden de la derecha. Un full outer join conserva además las filas de la derecha sin coincidencia.
- q: "¿Puede un left join devolver más filas que las de la tabla izquierda?"
  a: Sí. Si una clave de la izquierda coincide con varias filas de la derecha, la fila izquierda se repite una vez por cada coincidencia.
links:
- title: 'Ateko: guía para principiantes sobre uniones en CRM Analytics'
  url: https://cloudkettle.com/?p=17023
---
Estos tres tipos de unión difieren en qué registros sin coincidencia conservan. La muestra es la de antes: cuatro oportunidades, tres casos y solo la cuenta 1 en ambos lados.

- **Left join**: quedan las cuatro oportunidades. Las dos de la cuenta 1 aparecen dos veces por sus dos casos, así que obtienes seis filas. Las dos sin caso tienen vacíos los campos de caso.
- **Right join**: quedan los tres casos. Eso da cinco filas: los cuatro pares y el caso que no tiene oportunidad.
- **Full outer join**: no se pierde nada. Obtienes siete filas: los cuatro pares, dos oportunidades sin caso y un caso sin oportunidad.

Un right join es lo mismo que un left join con las dos entradas intercambiadas. Muchos equipos usan solo left joins, porque se leen mejor.

"Conserva todos los registros" no significa "conserva cada registro una vez". En todas las versiones los pares de la cuenta 1 se repiten, así que una suma simple del monto es demasiado alta. Quien cree el gráfico tiene que saberlo.
