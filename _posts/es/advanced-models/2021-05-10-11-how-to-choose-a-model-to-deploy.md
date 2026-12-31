---
title: Cómo elegir qué modelo de Einstein Discovery implementar
nav: Elige cuál implementar
description: Compara modelos con AUC, Gini, R², MAE y RMSE y revisa de dónde salen las columnas. El modelo más simple suele ser el mejor para implementar.
lang: es
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: "/es/advanced-models/how-to-choose-a-model-to-deploy/"
video: 1vYfxiqKStU
start: 303.1
end: 455.4
moments:
- at: 303
  label: AUC en la pestaña de validación cruzada
- at: 328
  label: Compara dos historias por Gini
- at: 356
  label: Métricas para predicciones numéricas
- at: 394
  label: "¿Las columnas están en Salesforce?"
- at: 433
  label: Empieza con un buen modelo
questions:
- q: "¿Cuál es la diferencia entre MAE y RMSE?"
  a: Los dos miden el error típico en la unidad del resultado, y más bajo es mejor. RMSE eleva primero los errores al cuadrado, así que unos pocos fallos grandes lo suben mucho más que a MAE.
- q: Dos modelos tienen casi la misma calidad. ¿Cómo eliges?
  a: Toma el que tiene menos columnas fáciles de obtener en producción. Es más fácil de explicar y mantener, y hay menos cosas que se puedan romper.
- q: "¿Qué valor de AUC significa que un modelo solo está adivinando?"
  a: 0.5. Un valor de 1.0 se ve perfecto, pero normalmente significa que una columna contiene la respuesta.
links:
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo en realidad?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: El nodo Predict en las recetas
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Ahora compara las dos historias. Para un resultado de sí o no, usa una misma medida para ambas, como Gini o AUC.

Antes de las columnas extra el Gini era 0.451. Después de agregarlas y limpiar, fue 0.450. Todo ese trabajo no cambió nada, así que implementa la primera.

Para un resultado numérico, mira tres valores:

- **R²**: más alto es mejor
- **MAE**, el tamaño promedio del error: más bajo es mejor
- **RMSE**, que castiga más los errores grandes: más bajo es mejor

Luego haz una pregunta práctica: ¿de dónde salen las columnas? Para puntuar registros de Salesforce, el modelo necesita esos valores en los registros. Si una columna viene de otro sistema, alguien tiene que crear y mantener una forma de traerla. Eso puede llevar meses. Otra vía es el nodo Predict de una receta, que puntúa filas de un dataset, así que ahí se pueden usar datos externos.

No esperes el modelo perfecto. Pon a trabajar uno bueno ahora y reemplázalo cuando haya mejores datos.
