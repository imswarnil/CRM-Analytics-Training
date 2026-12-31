---
title: 'Número o sí/no: qué casos de uso encajan'
nav: Número o sí/no
description: Einstein Discovery predice un número o uno de dos resultados. Mira ejemplos por industria y aprende a convertir un problema de negocio en una métrica.
lang: es
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/es/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: Dos tipos principales de resultado
- at: 921
  label: La herramienta detecta el tipo
- at: 975
  label: Cómo se ve cada tipo
- at: 1023
  label: Preguntas de negocio de ejemplo
- at: 1084
  label: De un problema a una métrica
- at: 1117
  label: Casos de uso por industria
questions:
- q: "¿Qué regresión usa Einstein Discovery de forma predeterminada para un número y cuál para sí o no?"
  a: Regresión lineal para un número y regresión logística para un resultado de sí o no. Lo decide según el tipo de la columna de resultado.
- q: "¿Puede Einstein Discovery predecir más de dos categorías?"
  a: Sí, hoy puede. Un modelo multiclase maneja un resultado de texto con más de dos valores. En 2021 se limitaba a números y resultados de dos valores.
- q: Un gerente dice "estamos perdiendo dinero". ¿Cómo lo conviertes en un proyecto de predicción?
  a: Busca una métrica que se pueda medir por registro y que la gente pueda influir, como el descuento por venta o los días para cerrar. Luego decide si maximizarla o minimizarla.
links:
- title: 'Trailhead: conoce Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Primero mira lo que quieres predecir. Su tipo decide el método.

**Un número.** ¿Cuántos ingresos traerá esta venta? ¿Cuántos días faltan para que se cierre? Aquí Einstein Discovery usa regresión lineal.

**Uno de dos resultados.** ¿Se irá este cliente? ¿Se convertirá este prospecto? Aquí usa regresión logística. No eliges tú el método; la herramienta revisa la columna de resultado y lo escoge.

Desde que se hizo este video, Salesforce agregó un tercer tipo: un resultado de texto con más de dos valores posibles.

Los proyectos reales no empiezan con una columna ordenada. Empiezan con una queja, como "somos muy lentos" o "los clientes se van". Tu trabajo es convertirla en una métrica que pueda subir o bajar:

1. Escribe la queja.
2. Pregunta cómo mediría el negocio una mejora.
3. Comprueba que ese valor exista en cada registro.

El error habitual es dejar vaga la meta.
