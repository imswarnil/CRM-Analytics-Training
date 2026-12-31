---
title: 'Caso de ventas diarias: ¿qué debe hacer una predicción?'
nav: Ventas diarias
description: 'Mira primero el resultado: un gerente ingresa una venta planeada y recibe la cantidad predicha, las razones y un cambio que vendería más.'
lang: es
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/es/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: El objeto Daily Sales
- at: 212
  label: Qué dice un registro
- at: 239
  label: Un gerente planea mayo
- at: 293
  label: Cantidad predicha y razones
- at: 333
  label: Cambia el descuento y guarda
- at: 396
  label: La meta y la medida
questions:
- q: "¿Por qué diseñar la pantalla del usuario final antes de entrenar un modelo?"
  a: Te dice qué predecir, para qué registro y en qué momento. También muestra qué campos puede cambiar de verdad el usuario, y deben estar en los datos de entrenamiento.
- q: "¿Cuál es la diferencia entre los registros con los que entrenas y los que puntúas?"
  a: Los de entrenamiento están terminados, así que se conoce su resultado. Los que se puntúan siguen abiertos, y el modelo estima el resultado con los campos ya llenos.
links:
- title: 'Trailhead: conoce Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
El ejemplo usa un objeto personalizado llamado Daily Sales. Cada registro tiene un mes, una ciudad, un producto, una promoción, un descuento y la cantidad vendida. Son ventas terminadas, así que se conoce el resultado.

Ahora piensa en una gerente de tienda en Boston que planea gorros para mayo. Crea un registro sin cantidad, porque todavía nadie la sabe. Una tarjeta en la página muestra tres cosas:

- la cantidad que espera el modelo
- las razones principales de ese número
- un cambio que debería subirlo, como un descuento del 5%

Cambia el descuento, guarda y tiene un plan.

Para llegar ahí necesitas una meta clara. Aquí es vender más piezas, así que la medida es la cantidad diaria y la quieres lo más alta posible. El dinero y la ganancia se dejan fuera a propósito.

Escríbelo antes de tocar datos. Muchos proyectos fallan porque el equipo entrena primero un modelo y después pregunta quién lo usará.
