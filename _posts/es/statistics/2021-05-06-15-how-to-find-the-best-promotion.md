---
title: Predice una campaña y encuentra la mejor promoción
nav: Predice y mejora
description: Ingresa un escenario, revisa la predicción barra por barra y deja que Einstein Discovery compare promociones. Mira por qué ignorar la barra baseline.
lang: es
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/es/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: Ingresa un escenario
- at: 825
  label: La predicción y sus razones
- at: 891
  label: Compruébala con lo que sabes
- at: 903
  label: "¿Qué promoción es mejor?"
- at: 941
  label: Qué es la barra baseline
- at: 973
  label: El sueldo a la edad cero
questions:
- q: "¿Qué es una variable accionable?"
  a: Una columna que las personas pueden cambiar, como la promoción o el descuento. El modelo prueba sus otros valores y sugiere el mejor. Una columna como ciudad puede explicar un resultado, pero nadie la puede cambiar.
- q: "¿Qué es el intercepto de un modelo de regresión?"
  a: El valor que da cuando todas las entradas son cero. A menudo queda fuera de los datos reales, así que solo no tiene sentido de negocio.
---
Abre **predictions and improvements** y describe una campaña: mayo, San Francisco, bufandas, un reembolso por correo, 10% de descuento. La respuesta es unas 806 unidades.

Nadie confía en un número sin una razón, así que repasa las barras. Los reembolsos por correo en San Francisco cuestan unas 294 unidades. Mayo es un mes débil ahí. Las bufandas se venden bien en esa ciudad, y la ciudad es fuerte en general. Cada punto coincide con lo que viste antes en la historia, así que la predicción es creíble.

Ahora di qué columnas puedes cambiar. Elige promoción y la herramienta compara las opciones:

- por correo: unas 806
- display: unas 1,765
- cupón: unas 1,780

Son estimaciones a partir de datos pasados. Prueba primero el cambio en una campaña pequeña.

Una barra se llama **baseline**. Es el valor de partida de la fórmula, no el promedio. Ajusta una línea a edad y sueldo y puede decir que un recién nacido gana 23,697 dólares. Eso está muy fuera de los datos y no significa nada. Ignora esta barra.
