---
title: Crea el dataset de entrenamiento desde un objeto Salesforce
nav: Crea el dataset
description: 'Convierte un objeto sincronizado de Salesforce en un dataset de entrenamiento con una receta corta: una entrada, los campos necesarios y una salida.'
lang: es
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/es/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: Crea un dataset en Analytics Studio
- at: 463
  label: Por qué una receta
- at: 532
  label: Elige el objeto sincronizado
- at: 571
  label: Escoge los campos
- at: 583
  label: Dónde agregarías más datos
- at: 637
  label: Agrega la salida y guarda
questions:
- q: Una receta no trae filas de un objeto de Salesforce. ¿Qué revisas primero?
  a: Que el objeto esté en la sincronización de datos y que esta haya corrido. Una receta con un objeto conectado lee la copia sincronizada, no el objeto en vivo.
- q: "¿Cuándo necesita un dataset de entrenamiento más de un objeto?"
  a: Cuando las razones del resultado están en otro lugar. Para predecir una venta quizá necesites la industria de la cuenta, el propietario y la cantidad de actividades, así que los unes a la oportunidad.
---
El CSV estaba bien para una primera prueba. Esta vez los datos vienen de un objeto de Salesforce, porque la predicción volverá luego al mismo objeto.

1. Ejecuta la sincronización de datos, para que CRM Analytics tenga una copia fresca del objeto.
2. En Analytics Studio elige **Create**, luego **Dataset**, y empieza una receta nueva.
3. Selecciona Daily Sales entre los objetos conectados y conserva los campos que necesitas. Un ID o número de registro no ayuda al modelo.
4. Agrega un nodo de salida y da al dataset un nombre claro, por ejemplo con el mes.
5. Guarda y ejecuta la receta. Mira el trabajo en Data Manager hasta que termine.

Esta receta no tiene pasos entre la entrada y la salida, porque el ejemplo es simple. En un proyecto real, el medio es donde está el trabajo: unir cuentas y usuarios o agregar una marca para las semanas con promoción.

Si el objeto falta o está vacío, revisa primero la sincronización.
