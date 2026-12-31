---
title: Explora tus datos antes de crear un modelo
nav: Explora los datos
description: Abre el dataset como lente antes de entrenar. Revisa las filas por valor, cambia a promedios y anota lo que ves para probarlo después.
lang: es
section: stories
number: 4
slug: why-explore-your-data-first
icon: telescope
permalink: "/es/stories/why-explore-your-data-first/"
video: yys0c9zPyj4
start: 707.0
end: 1009.7
moments:
- at: 707
  label: Abre el dataset como lente
- at: 802
  label: Cambia a la cantidad promedio
- at: 855
  label: Noviembre y diciembre son altos
- at: 886
  label: Destacan dos ciudades
- at: 898
  label: El correo es común y débil
- at: 980
  label: Lo que revela un vistazo rápido
questions:
- q: "¿Por qué mirar juntos el promedio y la cantidad de filas?"
  a: El promedio muestra qué grupo rinde bien, y el conteo cuántos datos hay detrás. Un promedio alto con un puñado de filas es evidencia débil.
- q: Tus datos de entrenamiento están perfectamente parejos en todas las categorías. ¿Es normal?
  a: No. Los datos reales son desiguales, así que los parejos suelen estar hechos para una demo o ya muestreados. Pregunta de dónde vienen antes de confiar en los resultados.
---
Haz clic en el dataset para abrirlo como lente. Cinco minutos aquí pueden ahorrar horas después.

**Primero, cuenta filas.** Hay unas 30,000. Agrúpalas por ciudad, artículo, descuento y mes. Cada valor tiene una cantidad parecida de filas, señal de datos de demostración. Los datos reales son mucho menos ordenados.

**Luego cambia la medida a la cantidad diaria promedio.** Una suma solo mostraría quién tiene más filas. Ahora ves diferencias:

- Noviembre y diciembre están muy por encima de los otros meses.
- Boston y San Francisco superan a las otras ciudades, con la misma cantidad de filas.
- Los descuentos se ven casi iguales.
- Las promociones por correo son más de la mitad de las filas, unas 17,000, y tienen el promedio más bajo.

Quizá la gente del negocio ya sabe estos hechos. Lo que normalmente no puede decir es por qué. Anota tus preguntas y guárdalas para el modelo.

Mira también los campos de sí o no. Si casi todas las filas tienen la misma respuesta, el modelo tiene poco de qué aprender.
