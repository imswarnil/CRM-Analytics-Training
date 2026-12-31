---
title: "¿Qué es un buen R cuadrado en datos de negocio?"
nav: "¿Qué R² es bueno?"
description: Una columna de texto como ciudad también puede tener R², y 19% puede servir. Mira por qué los límites de libro no sirven y por qué pesa el conteo.
lang: es
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: "/es/statistics/what-is-a-good-r-squared/"
video: HqbInfF2-18
start: 537.2
end: 647.1
moments:
- at: 537
  label: Convierte una ciudad en true y false
- at: 561
  label: Olvida los límites de libro
- at: 586
  label: Cómo se ven distintos valores
- at: 611
  label: Por qué 19% aún ayuda
questions:
- q: "¿Cómo se puede usar una columna de texto en una regresión?"
  a: Se convierte en marcas, una por cada valor, con 1 para true y 0 para false. Se llama codificación one-hot o de variables dummy.
- q: "¿Vale la pena implementar un modelo con R² de 0.25?"
  a: Puede ser. Compáralo con cómo se decide hoy. Si la gente adivina, un modelo que quita un cuarto del error cuadrático es una ganancia real.
links:
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
La ciudad es texto, así que ¿cómo puede tener un R²? Einstein Discovery convierte cada ciudad en una marca true o false, guardada como 1 o 0. Después el cálculo es igual que con números.

Muchos cursos enseñan límites fijos: más de 60% es bueno, menos de 30% es malo. Olvídalos en datos de negocio. Un laboratorio controla sus condiciones. Una tienda no controla el clima, las noticias ni el ánimo de un cliente.

El video muestra gráficos con valores que bajan. Con 80% los puntos están cerca de la línea. Con 19% apenas verías una línea si nadie la dibujara. Aun así, con 19% la columna quitó el 19% del error cuadrático, y eso puede bastar para decidir mejor.

Cuando son las personas quienes eligen, los valores bajos son normales. La ciudad, con 35.3%, es un resultado fuerte aquí.

Ten más cuidado en el otro extremo. Si una columna explica 95% o más, comprueba que no sea otra forma del resultado, como los ingresos cuando predices la cantidad.
