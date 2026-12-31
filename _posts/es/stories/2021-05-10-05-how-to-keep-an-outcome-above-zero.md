---
title: Dile al modelo que tu resultado no puede ser negativo
nav: Meta mayor que cero
description: Al crear un modelo de una cantidad, indica que el número es cero o más. Mira las otras opciones de configuración y cuándo importa cada una.
lang: es
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/es/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: Elige el resultado y la dirección
- at: 1023
  label: "¿El número es cero o más?"
- at: 1068
  label: Di no a las predicciones negativas
- at: 1082
  label: Solo insights o todo
- at: 1096
  label: Deja que la herramienta elija columnas
questions:
- q: "¿Por qué decirle a un modelo que el resultado nunca es negativo?"
  a: Sin eso, el modelo puede predecir valores como menos 20 piezas, que no tienen sentido. El ajuste lo hace usar una regresión que sirve para conteos.
- q: "¿Cuándo es correcta una predicción negativa?"
  a: Cuando el valor real puede bajar de cero, como la ganancia, el margen o el cambio neto de clientes. Entonces no debes limitar el resultado a cero o más.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
La primera pantalla de configuración pregunta qué quieres mejorar y en qué dirección. Aquí es la cantidad diaria, lo más alta posible.

Luego viene una pregunta pequeña con efecto real: ¿puede el valor ser menor que cero? Una tienda no puede vender menos 40 gorros, y estos datos no tienen devoluciones. Así que elige la opción de números de cero o más. Así el modelo nunca sugiere un resultado imposible.

Siguen dos decisiones más:

- **Solo insights, o insights y predicciones.** Con millones de filas, una primera ejecución rápida sin predicciones ahorra espera. Este dataset tiene seis columnas, así que ejecuta todo.
- **Columnas automáticas o manuales.** Automático es un buen inicio, y puedes cambiar la selección después.

Salesforce ahora usa la palabra modelo en lugar de historia, así que hoy haces clic en **Create Model** en el dataset. Algunas pantallas se ven distintas del video, pero la meta y la elección de columnas siguen ahí.
