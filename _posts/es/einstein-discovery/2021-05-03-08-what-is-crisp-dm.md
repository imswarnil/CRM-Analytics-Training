---
title: 'CRISP-DM: los seis pasos de un proyecto de predicción'
nav: El método CRISP-DM
description: CRISP-DM divide un proyecto de predicción en seis pasos, desde entender el negocio hasta implementar. Mira qué hacer en cada uno con Einstein Discovery.
lang: es
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/es/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: Empieza por el negocio
- at: 196
  label: El método CRISP-DM
- at: 247
  label: Entiende y prepara los datos
- at: 277
  label: Crea varios modelos
- at: 302
  label: Evalúa antes de implementar
- at: 338
  label: Prueba en silencio con pocos usuarios
questions:
- q: "¿Cuáles son los seis pasos de CRISP-DM?"
  a: Entender el negocio, entender los datos, preparar los datos, modelar, evaluar e implementar. A menudo vuelves a un paso anterior.
- q: "¿Qué es un lanzamiento oculto (dark launch) de una predicción?"
  a: El modelo corre sobre registros reales, pero solo unas pocas personas ven las puntuaciones, o ninguna. Tras unas semanas comparas lo predicho con lo real antes de darlo a todos.
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM es una forma antigua y conocida de llevar proyectos de datos.

1. **Entender el negocio.** Reduce todos los deseos a un resultado.
2. **Entender los datos.** Mira qué campos tienes y cuáles faltan.
3. **Preparar los datos.** Une fuentes y crea campos, normalmente en una receta.
4. **Modelar.** Ejecuta varias versiones y compáralas.
5. **Evaluar.** Revisa la calidad, si es posible con un científico de datos.
6. **Implementar.** Entrega las predicciones a los usuarios.

Fíjate qué poco de esto trata del modelo: solo los pasos 4 y 5. El resto depende de qué tan bien conoces el negocio y sus datos.

Entre la evaluación y la implementación, piensa en una prueba silenciosa. Deja que unos usuarios con experiencia vean las puntuaciones, o puntúa registros en segundo plano, y compara con lo que pasa de verdad tras unas semanas.

Implementar no es el final. El comportamiento cambia y un modelo envejece. Vigila su precisión en Model Manager. Muchos equipos planean la construcción y olvidan esta parte, y entonces nadie nota cuándo las puntuaciones dejan de ser correctas.
