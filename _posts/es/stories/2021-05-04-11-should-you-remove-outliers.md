---
title: 'Aviso de outliers: ¿debes quitar los valores extremos?'
nav: Aviso de outliers
description: La mayoría de las tiendas vende hasta 500 piezas al día y unas filas muestran 5,000. Mira dónde sale el aviso de atípicos y cómo decidir un máximo.
lang: es
section: stories
number: 11
slug: should-you-remove-outliers
icon: locate
permalink: "/es/stories/should-you-remove-outliers/"
video: N1Z7GYS16Ug
start: 311.4
end: 492.6
moments:
- at: 311
  label: Dónde están las alertas
- at: 357
  label: Mira la dispersión de valores
- at: 387
  label: Enfócate en días normales
- at: 399
  label: Pregunta primero al negocio
- at: 431
  label: Compara el modelo después
- at: 471
  label: Cómo se agrupan los números
questions:
- q: "¿De dónde vienen los atípicos en datos de ventas?"
  a: De errores de escritura, de eventos especiales como una liquidación por cierre o de unos pocos clientes muy grandes. Los errores pueden irse, pero los clientes grandes quizá necesiten su propio modelo.
- q: "¿Qué pierdes al filtrar los atípicos de los datos de entrenamiento?"
  a: El modelo no aprendió de esos casos, así que sus predicciones para ellos no son fiables. Anota el límite y di a los usuarios para qué registros sirve el modelo.
---
Abre los ajustes del modelo para ver sus alertas. En la cantidad diaria hay un aviso de atípicos (outliers), y el gráfico de valores lo explica. La mayoría de las filas está entre 0 y 500. Unas pocas muestran 3,000, 4,000 o hasta 5,000.

El modelo debe aprender lo que pasa en un día normal. Un puñado de valores enormes puede llevarlo en la dirección equivocada. La herramienta sugiere un máximo de unos 2,400.

No aceptes el número de inmediato:

1. Busca algunas filas extremas y muéstralas al negocio. ¿Fue un error, un cierre de tienda, un evento especial?
2. Acuerda un máximo y ponlo en el filtro de esa columna.
3. Ejecuta otra vez el modelo y compara su calidad con la versión anterior.

Conserva el cambio solo si ambas respuestas son buenas: el negocio está de acuerdo y el modelo mejora.

En la misma pantalla puedes cambiar cómo se divide un número en grupos. El predeterminado está bien para empezar.
