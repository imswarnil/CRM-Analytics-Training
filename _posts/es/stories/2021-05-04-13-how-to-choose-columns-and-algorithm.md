---
title: Elige las columnas y el algoritmo de tu modelo
nav: Columnas y algoritmo
description: Cómo funciona la selección automática en datasets anchos, cómo revisar columnas con un experto y cuándo cambiar el algoritmo del modelo.
lang: es
section: stories
number: 13
slug: how-to-choose-columns-and-algorithm
icon: list-checks
permalink: "/es/stories/how-to-choose-columns-and-algorithm/"
video: N1Z7GYS16Ug
start: 716.4
end: 895.4
moments:
- at: 716
  label: Selección automática o manual
- at: 733
  label: Más de 50 columnas
- at: 748
  label: Revisa cada columna con un experto
- at: 775
  label: Columnas casi vacías
- at: 817
  label: Un número necesita regresión
- at: 858
  label: Deja competir a los algoritmos
questions:
- q: "¿Qué hace un torneo de modelos en Einstein Discovery?"
  a: Entrena el modelo con varios algoritmos y conserva el que mejor rinde. Tarda más que entrenar con un algoritmo.
- q: "¿Por qué conservarías un modelo lineal si un modelo de árboles puntúa un poco mejor?"
  a: El lineal es más fácil de explicar, porque cada valor tiene un efecto claro. Si la ganancia es pequeña, los usuarios pueden confiar y usar más el simple.
- q: "¿Qué le preguntas a un experto del negocio sobre cada columna?"
  a: Qué significa, quién la llena y cuándo, y cada cuánto está vacía. Una columna que se llena solo después de conocer el resultado no se puede usar.
---
La pantalla de ajustes lista todas las columnas. Si el dataset tiene más de 50, la selección automática del video conserva como máximo 50 y las otras quedan en gris. La lista actual de límites de Salesforce no menciona un máximo, así que mira lo que muestra tu pantalla. Puedes activar o desactivar columnas tú.

No lo hagas solo. Agenda una llamada con alguien que conozca el proceso y repasen la lista. ¿Qué significa la columna? ¿Siempre se llena? Una columna de descuento vacía en casi todas las filas le enseña muy poco al modelo.

Quizá veas en el video una columna predicha de más. Está porque este dataset ya se puntuó una vez. Tú no la tendrás, y nunca debe ser una entrada.

El algoritmo también se define aquí. El resultado es un número, así que la herramienta empieza con un modelo lineal, llamado GLM. Puedes elegir uno basado en árboles, como GBM, XGBoost o random forest. O inicia un torneo, que los prueba todos y tarda más.

Empieza con el predeterminado. Cámbialo solo por una razón clara.
