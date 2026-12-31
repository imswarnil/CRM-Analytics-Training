---
title: Agrega predicciones a un dataset con un dataflow
nav: Puntúa un dataset
description: Carga el dataset, agrega el nodo de predicción, registra el resultado y ejecútalo. Hoy una receta puede hacer lo mismo y sumar razones y mejoras.
lang: es
section: deploy-predictions
number: 15
slug: how-to-score-a-dataset
icon: table-properties
permalink: "/es/deploy-predictions/how-to-score-a-dataset/"
video: rrJG90wzjqw
start: 318.9
end: 569.2
moments:
- at: 318
  label: Un dataflow solo para puntuar
- at: 369
  label: Carga el dataset y agrega el nodo
- at: 413
  label: Predicción y columna nueva
- at: 453
  label: Usa datos en vivo, no de entrenamiento
- at: 467
  label: Registra el dataset puntuado
- at: 547
  label: Guardado no es lo mismo que ejecutado
questions:
- q: "¿Qué agrega una receta a un dataset que un dataflow no, cuando ambos usan una predicción?"
  a: Ambos agregan la predicción. Una receta además puede agregar como columnas las razones principales y las mejoras sugeridas.
- q: "¿Por qué no debes puntuar el dataset con el que se entrenó el modelo?"
  a: Esos resultados ya se conocen, y el dataset puede actualizarse solo una vez al mes. Los usuarios necesitan puntuaciones de registros abiertos con datos actuales.
links:
- title: Crea aplicaciones inteligentes con el nodo Predict en recetas
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
El dataflow tiene tres nodos.

1. **Cargar.** Un nodo edgemart lee un dataset que ya existe.
2. **Predecir.** El nodo de predicción toma esos datos, usa la predicción sin objeto y escribe el resultado en una columna nueva, como predicted_dailyQTY.
3. **Registrar.** El último nodo guarda un dataset nuevo, por ejemplo DailySales_Scored.

Actualiza el dataflow y luego ejecútalo. En el video el presentador espera un resultado que nunca llega, porque solo lo había guardado. Revisa el trabajo en el monitor.

Elige bien también la entrada. La demo carga los datos de entrenamiento para abreviar. En la vida real cargas el dataset en vivo que está detrás de tus dashboards y ejecutas el trabajo tan seguido como cambien esos datos.

Un dataflow devuelve solo la predicción. En un proyecto nuevo, usa una receta con su nodo **Discovery Predict**. También puede guardar las razones principales y las mejoras, para que un dashboard diga por qué una venta tiene puntuación baja.
