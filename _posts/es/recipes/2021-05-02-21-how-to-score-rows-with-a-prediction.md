---
title: Puntúa filas con Discovery Predict en una receta
nav: Discovery Predict
description: Agrega una predicción de Einstein Discovery a cada fila de un dataset. Elige la predicción implementada, asigna sus campos y cuántas razones incluir.
lang: es
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/es/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: Una receta con una predicción
- at: 41
  label: Asigna los campos
- at: 65
  label: Predictores principales y mejoras
- at: 97
  label: Los pasos en breve
questions:
- q: "¿Qué necesitas antes de usar Discovery Predict en una receta?"
  a: Una predicción implementada y una columna para cada campo que espera el modelo. Si los nombres difieren, los conectas en el paso de asignación.
- q: "¿Por qué puntuar filas en una receta si la predicción ya está en la página de registro?"
  a: La página de registro ayuda con un registro. Las puntuaciones en un dataset permiten ordenar, filtrar y graficar todos juntos, como las ventas más en riesgo.
links:
- title: 'Salesforce Blogger: el nodo predict en las recetas'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Si tienes una predicción de Einstein Discovery, una receta puede aplicarla a cada fila y guardar la puntuación como un campo normal.

1. Carga el dataset que quieres puntuar.
2. Agrega un nodo Transform y elige **Discovery Predict**.
3. Escoge la predicción implementada.
4. Asigna sus campos. El modelo del ejemplo espera cinco, como artículo, mes y promoción. Revisa cada par, aunque los nombres coincidan.
5. Elige cuántos predictores principales agregar, hasta tres, y si agregar mejoras. Las mejoras no funcionan con todos los tipos de modelo.
6. Haz clic en Apply y agrega un nodo de salida.

Las columnas nuevas son la puntuación, las razones principales con su efecto y las acciones sugeridas.

Agrega las razones solo si un dashboard las muestra. Cada una trae más columnas.

Las puntuaciones son tan viejas como la última ejecución. Si cambia el modelo o los datos, ejecuta la receta otra vez antes de que alguien use los números.
