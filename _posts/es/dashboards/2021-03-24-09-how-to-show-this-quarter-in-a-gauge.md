---
title: Muestra el monto de este trimestre en un gráfico gauge
nav: Gauge del trimestre
description: Filtra una consulta al trimestre actual con una fecha relativa, muestra el total como gauge y aprende tres formas de abrir una consulta para editarla.
lang: es
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/es/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: Un total del trimestre actual
- at: 1435
  label: Suma del monto sin grupo
- at: 1447
  label: Opciones de filtro de fecha
- at: 1476
  label: Elige el trimestre actual
- at: 1489
  label: Tres formas de editar una consulta
- at: 1520
  label: Cambia a un gauge
questions:
- q: "¿Cuál es la diferencia entre un filtro de fecha absoluto y uno relativo?"
  a: Uno absoluto tiene fechas fijas y hay que cambiarlo a mano. Uno relativo, como el trimestre actual, avanza con el calendario.
- q: "¿Cuándo es mejor un gauge que un número simple?"
  a: Cuando hay una meta o un rango con el cual comparar. Sin él, un widget de número dice lo mismo en menos espacio.
snippets:
- title: Monto total del trimestre actual
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Los gerentes suelen pedir primero un número: ¿cuánto hay en este trimestre?

1. Agrega un widget de gráfico y abre su consulta. Llámala "Current quarter amount".
2. Usa la suma del monto y quita el grupo, para que quede un solo total.
3. Agrega un filtro por fecha de cierre y elige **current quarter** en la lista.
4. Presiona Done.

El filtro de fecha tiene varios tipos. Los períodos listos y las fechas relativas avanzan con el calendario. Las fechas absolutas se quedan donde están.

Una sola barra es una mala forma de mostrar un total. Abre la consulta otra vez, mira los gráficos sugeridos y elige el gauge. Agrega un título y el tema oscuro.

Hay tres formas de volver a una consulta: hacer doble clic en el widget, usar su opción de editar o buscar la consulta en la lista del lienzo.

Si el resultado sale vacío, mira tus datos antes que el filtro. Los datasets de práctica suelen tener años y no tienen ninguna venta en el trimestre actual.
