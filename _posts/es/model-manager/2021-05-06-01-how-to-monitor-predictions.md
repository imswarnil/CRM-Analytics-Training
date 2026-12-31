---
title: 'Model Manager: vigila las predicciones implementadas'
nav: Vigila predicciones
description: Model Manager lista cada predicción de Einstein Discovery implementada, sus modelos activos, cuántas puntuaciones ha hecho y avisos sobre los datos.
lang: es
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: "/es/model-manager/how-to-monitor-predictions/"
video: CMAFDfxLQLc
start: 3.7
end: 130.2
moments:
- at: 3
  label: Por qué hay que vigilar las predicciones
- at: 27
  label: Las predicciones y sus modelos
- at: 52
  label: Avisos sobre los datos
- at: 66
  label: La plantilla de precisión
questions:
- q: "¿Cuál es la diferencia entre un modelo y una definición de predicción?"
  a: Un modelo es el resultado entrenado de un análisis. Una definición de predicción es el contenedor implementado que Salesforce llama, y puede tener varios modelos, cada uno para su segmento de registros.
- q: "¿Por qué un modelo puede empeorar después de publicarlo si nadie lo cambió?"
  a: 'El negocio avanza: aparecen productos, precios o tipos de cliente nuevos que no estaban en los datos de entrenamiento. Se llama drift y se corrige reentrenando con datos recientes.'
links:
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
- title: Administrar modelos de Einstein Discovery en el mundo real
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
Implementar una predicción no es el final del trabajo. Alguien tiene que comprobar que siga dando buenas respuestas, y Model Manager es el lugar para eso. Abre Analytics Studio y mira cerca de la parte inferior del menú izquierdo.

La lista muestra cada predicción implementada y los modelos que contiene. Vale la pena mirar tres cosas con regularidad:

- **Modelos activos.** Una predicción puede usar un modelo o varios.
- **Predicciones totales.** Cuenta ejecuciones de puntuación, no registros. Un registro puntuado tres veces cuenta tres veces.
- **Avisos.** Señalan columnas faltantes, o valores que el modelo nunca vio en el entrenamiento.

Muchos problemas se pueden arreglar aquí editando los ajustes, así que no tienes que implementar de nuevo.

También puedes crear un dashboard de precisión desde una plantilla. Compara lo que se predijo con lo que pasó de verdad, una vez que un registro termina. Si la precisión cae por debajo de lo que necesitas, vuelve a los datos y al modelo.
