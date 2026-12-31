---
title: 'Gráfico de residuos: cuándo un modelo debe ser dos'
nav: "¿Un modelo o dos?"
description: Grafica valores reales contra predichos. Los puntos cerca de la diagonal son buenos. Si los grandes se abren, dos modelos pueden funcionar mejor.
lang: es
section: stories
number: 17
slug: when-one-model-should-become-two
icon: chart-scatter
permalink: "/es/stories/when-one-model-should-become-two/"
video: N1Z7GYS16Ug
start: 1714.3
end: 1852.2
moments:
- at: 1714
  label: Un gráfico de residuos útil
- at: 1731
  label: Puntos cerca de la diagonal
- at: 1752
  label: Los valores grandes se abren
- at: 1781
  label: Un modelo bajo 1,000 y otro sobre
- at: 1795
  label: Ambos bajo la misma predicción
questions:
- q: "¿Qué significa que los puntos de real contra predicho se abran como un abanico?"
  a: Los errores crecen con el tamaño del valor. Puede ser aceptable si el error se mantiene igual en porcentaje. Si no, divide los datos o agrega columnas que expliquen los casos grandes.
- q: "¿Qué campos puedes usar para dividir una predicción en segmentos?"
  a: Campos cuyo valor se conoce al puntuar el registro, como región, línea de producto o tipo de registro. Un campo que se llena al final no puede enviar un registro nuevo al modelo correcto.
---
Pon el valor real en un eje y la predicción en el otro. Si el modelo fuera perfecto, todos los puntos estarían en una diagonal. En la práctica quieres una nube angosta alrededor.

En el ejemplo, los puntos de ventas pequeñas se mantienen juntos. En las ventas grandes se abren mucho. Así que un modelo tiene que describir dos situaciones distintas, y le va bien solo en una.

Una respuesta posible es dividir los datos:

1. Entrena un modelo con las ventas más pequeñas, por ejemplo de menos de 1,000 piezas.
2. Entrena otro con las más grandes.
3. Implementa ambos bajo la misma predicción, cada uno con su filtro.

Salesforce elige entonces el modelo correcto para cada registro, y los usuarios no notan nada.

Cuidado con el filtro. El video divide por cantidad diaria para mantener la idea simple, pero en una venta planeada todavía no conoces ese número. En un proyecto real usa algo que sepas antes, como el tamaño o tipo de tienda.
